"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { escapeHtml, isPhone } from "@/lib/contact";
import { contactSchema, type ContactInput } from "@/lib/schema";
import { createPublicClient } from "@/lib/supabase/public";
import { createThrottle } from "@/lib/throttle";

const SUCCESS = {
  success: true,
  message: "Transmission received. Our engineering team will review your requirements.",
};
const FAILURE = { success: false, message: "An internal system error occurred. Please try again." };

// 5 messages per visitor every 15 minutes.
const limiter = createThrottle(5, 15 * 60 * 1000);

type Message = { name: string; contact: string; projectType: string; message: string };

/** Puts the message in the admin inbox. The anon key may only insert, never read. */
async function saveToInbox({ name, contact, projectType, message }: Message): Promise<boolean> {
  const supabase = createPublicClient();
  if (!supabase) return false;
  try {
    const { error } = await supabase
      .from("contact_messages")
      .insert({ name, email: contact, project_type: projectType, message, status: "new" });
    if (error) console.error("[contact] Could not save the message:", error.code, error.message);
    return !error;
  } catch (error) {
    console.error("[contact] Could not save the message:", error);
    return false;
  }
}

async function sendEmail({ name, contact, projectType, message }: Message): Promise<boolean> {
  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_EMAIL_TO) {
    console.error("[contact] Email is not configured: missing RESEND_API_KEY or CONTACT_EMAIL_TO.");
    return false;
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      // Using Resend's shared sending domain for now — no setup required.
      // Once you verify rrdigitalsolutions.org with Resend, change this to
      // something like "R&R Digital Solutions <contact@rrdigitalsolutions.org>".
      from: "R&R Digital Solutions <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL_TO,
      replyTo: isPhone(contact) ? undefined : contact,
      subject: `New Project Inquiry: ${projectType} — ${name.replace(/\s+/g, " ")}`,
      // Everything the visitor typed is escaped before it goes into HTML.
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #111;">
          <h2 style="margin-bottom: 4px;">New Contact Form Submission</h2>
          <p style="color: #666; margin-top: 0;">via rrdigitalsolutions.org</p>
          <table style="border-collapse: collapse; margin: 16px 0;">
            <tr><td style="padding: 4px 12px 4px 0; font-weight: bold;">Name</td><td>${escapeHtml(name)}</td></tr>
            <tr><td style="padding: 4px 12px 4px 0; font-weight: bold;">Contact</td><td>${escapeHtml(contact)}</td></tr>
            <tr><td style="padding: 4px 12px 4px 0; font-weight: bold;">Project Type</td><td>${escapeHtml(projectType)}</td></tr>
          </table>
          <p style="font-weight: bold; margin-bottom: 4px;">Message</p>
          <p style="white-space: pre-wrap; border-left: 3px solid #69d8d0; padding-left: 12px;">${escapeHtml(message)}</p>
        </div>
      `,
    });
    if (error) console.error("[contact] Resend error:", error);
    return !error;
  } catch (error) {
    console.error("[contact] Email failed:", error);
    return false;
  }
}

/**
 * Saves the message to the inbox first, then emails it. The visitor sees success
 * if at least one of the two worked, so a message is never reported lost when
 * the owner has it, and never reported sent when nobody has it.
 */
export async function submitContactForm(data: ContactInput) {
  const validation = contactSchema.safeParse(data);
  if (!validation.success) {
    return {
      success: false,
      errors: validation.error.flatten().fieldErrors,
      message: "Validation failed.",
    };
  }

  const { name, email: contact, projectType, message, hp } = validation.data;
  if (hp) return SUCCESS; // a bot: say nothing went wrong, keep nothing

  // Vercel sets x-forwarded-for itself, so visitors can't spoof it there.
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const wait = limiter.register(ip);
  if (wait) return { success: false, message: `Too many messages. Please try again in ${wait} min.` };

  const entry = { name, contact, projectType, message };
  const saved = await saveToInbox(entry);
  const sent = await sendEmail(entry);
  return saved || sent ? SUCCESS : FAILURE;
}

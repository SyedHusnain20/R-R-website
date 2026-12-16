"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import * as z from "zod";
import { requireAdmin } from "@/lib/auth/session";
import { MESSAGE_STATUSES, type MessageStatus } from "@/lib/contact";

/** Admin pages only: the inbox is never shown on the public site. */
const refresh = () => revalidatePath("/admin", "layout");

/** Marks a new message as read, then shows it. A button, so that link prefetching never marks anything. */
export async function openMessage(id: string) {
  const { supabase } = await requireAdmin();
  const messageId = z.uuid().parse(id);
  const { error } = await supabase.from("contact_messages").update({ status: "read" }).eq("id", messageId).eq("status", "new");
  if (error) throw new Error(error.message);
  refresh();
  redirect(`/admin/inbox/${messageId}`);
}

export async function setMessageStatus(id: string, status: MessageStatus) {
  const { supabase } = await requireAdmin();
  if (!MESSAGE_STATUSES.includes(status)) throw new Error("Unknown status");
  const { error } = await supabase.from("contact_messages").update({ status }).eq("id", z.uuid().parse(id));
  if (error) throw new Error(error.message);
  refresh();
}

export async function deleteMessage(id: string) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("contact_messages").delete().eq("id", z.uuid().parse(id));
  if (error) throw new Error(error.message);
  refresh();
  redirect("/admin/inbox");
}

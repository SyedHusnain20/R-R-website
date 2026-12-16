-- =====================================================================
-- Phase 9c: let contact_messages accept everything the form offers.
-- Run once in the Supabase SQL Editor, after phase9-schema.sql.
-- Safe to run again. Without it, messages with a WhatsApp number or with
-- "Custom Software Development", "Web Application" or "Custom Chatbots"
-- are emailed but NOT saved to the inbox.
-- =====================================================================

alter table public.contact_messages drop constraint if exists contact_messages_email_check;
alter table public.contact_messages add constraint contact_messages_email_check
  check (char_length(email) between 3 and 320
         and (email like '%_@_%' or email ~ '^[+]?[0-9 ().-]{7,25}$'));

alter table public.contact_messages drop constraint if exists contact_messages_project_type_check;
alter table public.contact_messages add constraint contact_messages_project_type_check
  check (project_type in ('AI Automation', 'Custom Software Development', 'Data Analytics', 'Digital Strategy',
                                  'Web Application', 'Custom Chatbots', 'Custom Development'));

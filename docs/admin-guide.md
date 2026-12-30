# How to add and manage projects

For the site owner. No code is needed: everything is done in the admin panel.

**Sign in:** go to `https://<your-site>/admin` and use your admin email and password. After 5 wrong attempts you have to wait 15 minutes.

## The dashboard

Projects are listed in two groups, **Business Automation & Analytics** and **AI & Software Engineering**. The same order and grouping is used on the home page. Use the buttons at the top to show one group only.

Each project has:

| Button | What it does |
|---|---|
| **Edit** | Opens the editor |
| **Preview** | Shows the project page exactly as visitors will see it. It shows the **saved** version, so save first. Works for drafts too. |
| **Publish / Unpublish** | Puts the project on the website or takes it off. Unpublished projects are drafts: visitors cannot see them. |
| **↑ / ↓** | Moves the project up or down inside its group. This is the order visitors see. |
| **Delete → Confirm delete** | Deletes the project for good, together with the images and presentation you uploaded for it. |

## Adding a project

1. Click **New project**.
2. Fill in the sections (below). Only **Title** is required. Empty sections are hidden on the public page, so you can start small and add more later.
3. Click **Save draft**, then **Preview** on the dashboard to check it.
4. When it looks right, click **Edit → Publish** (or **Unpublish / Publish** on the dashboard).

New projects are added at the **end** of their group. Use ↑ / ↓ to move them.

### Basics

- **Category:** which of the two groups it appears in.
- **Title:** shown on the card and as the page heading. Copy and paste exact wording, including dashes.
- **Slug:** the web address, e.g. `shariahease` gives `/projects/shariahease`. Leave it blank to create it from the title. Only letters, numbers and hyphens. Changing it later changes the link, so old links to the page stop working.
- **Tagline:** one or two sentences on the card, and the search-engine description.
- **Card tag:** the small badge on the card, e.g. `FinTech`.
- **Icon:** shown on the card when there is no cover image.
- **Cover image:** shown on the card and when the page is shared on social media. Click **Upload image**.
- **Tech stack:** one item per line.

### Overview

The main description. Written in **Markdown** (see the cheat sheet below). Use **Preview** above the box to see how it will look, then **Write** to go back to editing.

### Workflow

- **Workflow steps:** click **Add step**, then fill in the title and a short description. Use ↑ / ↓ to reorder and **Remove** to delete a step. Every step needs a title.
- **Workflow diagram:** an optional image.

### Case study

- **Problem, Solution, Results:** Markdown, all optional.
- **Metrics:** click **Add metric**. Value is the number (e.g. `60%`), Label says what it means (e.g. `less audit time`). Only add numbers that are true.

### Media

- **Video link:** a YouTube or Vimeo link. Paste the normal address from the browser.
- **Gallery images:** click **Add images**, you can choose several at once. Use ← / → to change the order.

### Resources

- **Presentation:** a **PDF** (can be viewed on the page) or **PPTX** (visitors download it). Up to 25 MB.
- **Live link / Repository link:** full addresses starting with `https://`.
- **Client / Year:** optional. The year must have 4 digits.

## Uploading files

- **Images:** JPG, PNG, WebP, AVIF or GIF, up to 5 MB. Large photos and screenshots are shrunk automatically (longest side 2000 px) and saved as WebP, so you rarely need to resize them yourself.
- **Presentations:** PDF or PPTX, up to 25 MB.
- An upload is only **kept when you save the project**. If you upload and then leave the page, nothing is attached.
- **Replace** swaps a file for a new one, **Remove** detaches it. The old file is deleted from storage when you save, unless another project still uses it.
- You can also paste a link to a file that is hosted somewhere else. Those are never deleted by the site.

## Services, Process steps, Testimonials, Experience and FAQ

Use the tabs at the top of the admin (**Services**, **Process steps**, **Testimonials**, **Experience**, **FAQ**). They all work the same way as projects, only simpler: **New …**, fill in the form, **Save draft** or **Publish**; **Edit**, **Publish / Unpublish**, **↑ / ↓** to reorder and **Delete → Confirm delete** on the list.

| Tab | Shown on | Notes |
|---|---|---|
| **Services** | Home page, "Core Specializations" cards | Title, a short description (up to 300 characters), a cover picture of a related project, its case study link, an optional live link, and an icon used when there is no picture. |
| **Process steps** | Home page, "The Engineering Protocol" | The numbers 01, 02, … follow the order, so just reorder with ↑ / ↓. |
| **Testimonials** | Home page, "What Clients Say" | Only add **real** quotes, with the client's permission. A client photo or logo is optional. The whole section stays hidden until at least one is published. |
| **Experience** | About page, "Experience" | One entry per job. Put the same **Person** name on entries that belong together, and they are grouped under that name. Hidden until one is published. |
| **FAQ** | Home page, "System Clarifications" | Question (up to 200 characters) and answer (up to 1000, shown as one paragraph). The same list is given to search engines. The section is hidden while nothing is published. |

Drafts are never shown to visitors, and changes appear on the website as soon as you save.

## Chatbot (what the bot knows)

The **Chatbot** tab holds the facts the website assistant answers from. Each entry has a title, keywords and the text.

- The bot picks up to 3 published entries whose keywords or title words appear in the visitor's question. Add the words people would really type.
- If nothing matches, it uses the **first** entry in the list, so keep the company overview on top.
- Changes apply to the next question after you save.
- The bot does **not** read the Services, Projects or FAQ tabs. When those change, update its entries too.
- Keyword matching works with English letters and numbers only.

## Inbox (contact form messages)

The **Inbox** tab lists messages from the website, newest first. The number on the tab is how many are unread.

- **Open** shows the whole message and marks it read.
- **Reply by email** opens your email program. **Reply on WhatsApp** appears when the visitor left a number; a number starting with 0 is treated as a Pakistani number, so check it for visitors from abroad.
- **Mark as unread**, **Archive** (moves it to the **Archived** view) and **Delete → Confirm delete** (permanent).

You still get each message by email as before. Times are shown in Pakistan time.

## Markdown cheat sheet

```
## A heading
Normal text with **bold** and *italic*.

- A bullet
- Another bullet

1. A numbered step
2. Another step

[Link text](https://example.com)
![Image description](https://link-to-image)
```

Plain HTML is not allowed (the site ignores it for safety).

## Good to know

- **Drafts are private.** Only the admin can see them, including their preview.
- **Changes show up immediately** on the home page and project pages after you save, publish, unpublish, reorder or delete.
- **Pressing Enter** in a form field saves without changing the published state. Use the **Publish / Unpublish** buttons to change it.
- **Sign out** with the button on the dashboard, especially on shared computers.

## If something goes wrong

| Problem | What to do |
|---|---|
| "That slug is already used" | Another project has that slug. Pick a different one. |
| "Every workflow step needs a title" | A step has a description but no title. Fill it in or remove the step. |
| "Upload failed" | Check the size limits above and your connection, then try again. |
| "Could not reach the server" | Your connection dropped. Your typing is still in the form: try Save again. |
| Sent back to the login page | Your session ended. Sign in again. Unsaved typing is lost, so save regularly. |
| A change is not visible on the public site | Hard-refresh the page (Ctrl+Shift+R). Changes made inside the Supabase dashboard can take up to an hour. |

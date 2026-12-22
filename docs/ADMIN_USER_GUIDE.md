> **Not current.** The admin described here was removed in commit `6bf3c4b`. Content is now edited in `src/data/`; see the README.

# Natural Vastu — Admin User Guide

## Accessing the Admin Console
- Navigate to `/admin/login`.
- Public self-registration is disabled for security. New administrators can only be provisioned by an existing `super_admin` or `admin` under **Admin Users** (`/admin/users`).

## Core Workflows

### 1. Dashboard Overview (`/admin/dashboard`)
Displays live database counts for Total Enquiries, New Enquiries, Scheduled Consultations, Completed Consultations, Product Enquiries, Course Enquiries, Published Articles, Active Services, and recent audit activity.

### 2. Consultation Management (`/admin/consultations`)
- Search enquiries by reference code, client name, mobile number, or city.
- Filter by status: `New`, `Contacted`, `Scheduled`, `In Progress`, `Completed`, `Cancelled`.
- Click any row to view property requirements, open private floor plan / photo attachments (served via authenticated access / signed URLs), set scheduled dates and follow-up reminders, add internal notes, and inspect full status history.
- Click **Export CSV** to download filtered records.

### 3. Product & Course Enquiries (`/admin/enquiries`)
- Track incoming product enquiries (`NV-P-*`) and course mentorship enquiries (`NV-C-*`) and update their status (`New`, `Contacted`, `Completed`/`Enrolled`, `Cancelled`).

### 4. Services, Products, Courses & Insights CMS
- Manage content with **Draft** and **Published** states (`/admin/services`, `/admin/products`, `/admin/categories`, `/admin/courses`, `/admin/insights`).
- Draft entries are never exposed on the public website.
- Use the preview icon on published items to inspect the live public page.

### 5. Case Studies & Testimonials (`/admin/case-studies`, `/admin/testimonials`)
- Items appear publicly **only** when both **Published** AND **Client Permission Verified** are checked.
- If zero approved items exist, those sections automatically remain hidden on the public homepage.

### 6. Media Library & Website Settings (`/admin/media`, `/admin/settings`)
- Upload approved images under **Media Library** and copy their URLs.
- Update company contact numbers, Ashok Nagar Kanpur address, official email, social links, logo, transparent header logo, favicon, hero imagery/text, founder photo approval toggle, section visibility toggles, and notification email under **Website Settings**.

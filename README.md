# GrowMeOnline — Find Trusted Local Suppliers

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![TanStack Start](https://img.shields.io/badge/TanStack_Start-1-FF4154?style=for-the-badge&logo=reactquery&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%7C%20Auth%20%7C%20Storage-3FCF8E?style=for-the-badge&logo=supabase&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

## Project Overview

GrowMeOnline is a business marketplace connecting customers with local suppliers and service providers. Customers can discover supplier listings and send enquiries through in-app messaging. Suppliers can manage their business presence, respond to qualified leads, and access subscription features. Administrators review supplier profiles, qualify incoming leads, and manage marketplace categories, packages, and subscriptions.

The application is built with React, TypeScript, TanStack Start, and Supabase. Its interface includes public marketplace pages, supplier tools, and a separate administration area.

## Process Flows

The diagrams below reflect what is implemented today. Items not yet built (for example subscription expiry reminder emails) are listed under [Coming next](#coming-next).

### Status legend

Supplier profile verification status and lead status appear throughout the flows:

| Supplier profile status | Meaning |
| --- | --- |
| `draft` | Profile being edited, not yet submitted |
| `pending_verification` | Submitted, awaiting admin review |
| `validated` | Admin approved — listed publicly, can receive enquiries |
| `rejected` | Admin rejected — supplier edits and resubmits |

| Lead (enquiry) status | Meaning |
| --- | --- |
| `pending_review` | Customer submitted, awaiting admin review (hidden from supplier) |
| `qualified` | Admin approved — visible to supplier, counts toward free quota |
| `rejected` | Admin rejected — hidden from supplier, does not count toward quota |
| `in_progress` | Supplier actively working on the lead |
| `closed` | Lead completed |

### Customer journey

```mermaid
flowchart LR
    A[Browse listings and categories] --> B[View supplier profile]
    B --> C[Send enquiry: name, email, cell, message, optional photo]
    C --> D[Sees confirmation: enquiry is under review by our team]
    D --> E{Admin decision}
    E -->|Qualified| F[Supplier contacts customer]
    E -->|Rejected| G[Customer receives rejection email with reason]
```

Every enquiry is first reviewed by an admin before a supplier ever sees it. Suppliers can only see qualified, in-progress, and closed leads — never pending or rejected ones.

### Supplier journey

```mermaid
flowchart TD
    A[Sign up with email and password] --> B[Verify email]
    B --> C[Create business profile - autosaved draft]
    C --> D[Submit profile for review]
    D --> E{Admin decision}
    E -->|Rejected with reason| F[Edit profile and resubmit]
    F --> D
    E -->|Validated| G[Listed publicly - can receive enquiries]
    G --> H[Choose package]
    H --> I[Yoco checkout]
    I --> J[Subscription active]
    J --> K[Receive qualified leads - 5 free, then unlimited while subscribed]
    K --> L[Work leads: in progress, then closed]
    L --> M{Subscription expiring?}
    M -->|Renew - expiry extends| H
    M -->|Expired| N[Profile stays listed - past leads visible - new enquiries blocked until renewal]
    N --> H
```

Sign-up also offers a Google button, which is a visible placeholder until Google OAuth is wired up. The first 5 qualified leads are free; after that, an active subscription is required to keep receiving leads.

### Admin workflow

```mermaid
flowchart TD
    A[Admin login] --> B[Review submitted supplier profiles]
    B --> C{Decision}
    C -->|Approve| D[Profile validated - approval email sent]
    C -->|Reject with reason| E[Profile rejected - rejection email sent]
    A --> F[Lead Qualification Queue]
    F --> G{Decision}
    G -->|Approve lead| H[Lead qualified - supplier notified - counts toward quota]
    G -->|Reject with reason| I[Lead rejected - customer notified - no quota impact]
    A --> J[Manage: Live Suppliers, Categories, Packages, Subscriptions, Enquiries, Audit Log]
```

### System data flow

```mermaid
flowchart TD
    A[Customer submits enquiry] --> B[createEnquiry server function]
    B --> C[Saved to tb_enquiry with status pending_review]
    C --> D[Quota enforced in the database - the trigger is the authority]
    C --> E[Forwarded best-effort to Chatwoot - Growmeonline leads inbox]
    E -->|Chatwoot down| F[Enquiry is still saved - customer still gets through]
    C --> G[Emails: customer confirmation + admin pending-review alert]
    G --> H{Admin reviews lead}
    H -->|Approve| I[review_enquiry marks it qualified - supplier gains access]
    H -->|Reject with reason| J[Lead hidden from supplier - no quota impact]
```

Notes:

- The database is the only place customers and suppliers cannot bypass — UI checks are convenience only, and the free-lead quota is enforced by a database trigger.
- Chatwoot and email sends are best-effort: a failure in either never loses an enquiry.

### Lead qualification and free quota

```mermaid
flowchart LR
    A[New enquiry: pending_review] --> B{Admin review}
    B -->|Approve| C[Qualified]
    B -->|Reject| D[Rejected - does not count]
    C --> E[In Progress]
    E --> F[Closed]
    C --> G[Counts toward free quota: 5 qualified leads free]
    G -->|5th qualified lead reached| H[New enquiries blocked until subscription]
```

Only `qualified` leads count toward the free quota. `pending_review`, `rejected`, and `closed` leads never consume it.

### Payments

```mermaid
flowchart TD
    A[Supplier picks a package] --> B[Redirected to Yoco secure checkout]
    B --> C{Payment result}
    C -->|Success| D[Signature-verified webhook activates subscription]
    D --> E[Start and expiry dates from package length - early renewal extends expiry]
    C -->|Failure| F[Payment Failed page with retry]
    E --> G[Expired: new enquiries blocked - profile stays listed - past leads visible]
```

A subscription only becomes active when Yoco itself confirms the payment through a signature-verified webhook, so payment status never relies on browser logic.

### Notifications map

| Email | Recipient | Trigger |
| --- | --- | --- |
| Profile Submitted | Supplier | Supplier submits profile for review |
| Profile Approved | Supplier | Admin validates profile |
| Profile Rejected | Supplier | Admin rejects profile |
| Enquiry Received | Customer | Enquiry submitted |
| New Enquiry Pending Review | All active admins | Enquiry submitted |
| New Qualified Lead | Supplier | Admin approves a lead |
| Enquiry Update (rejected) | Customer | Admin rejects a lead, includes reason |
| Subscription Activated | Supplier | Yoco webhook confirms payment |
| Payment Unsuccessful | Supplier | Yoco reports a failed payment |
| Signup confirmation / Password recovery / Email change | Account owner | Supabase Auth events |

All transactional emails use the GrowMeOnline-branded templates in `src/lib/email-templates/` and are sent best-effort — an email failure never blocks the underlying action.

## Coming next

- Subscription expiry reminder emails (30/7/1 days before expiry) — needs a scheduled job.
- Live Yoco payments — blocked on the merchant account (secret key + webhook registration).
- Google OAuth sign-in — button and code path are in place, awaiting activation.
- Automated lead qualification (spam scoring, duplicate detection) — designed to reuse the same `review_enquiry` database function.

## Branch Structure

- **`main`** — primary branch for the application
- **Feature branches** — use focused branches for individual changes and pull requests

## Features

### Customer marketplace

- Browse supplier listings and categories.
- View supplier profiles and business details.
- Contact suppliers using in-app enquiries, reviewed by the team before delivery.

### Supplier portal

- Create an account and manage a business profile.
- Track supplier profile verification and subscription status.
- View and manage qualified leads, reviews, and analytics.
- Configure account settings and subscription details.

### Administration

- Review supplier profiles and approve or reject verification requests.
- Review and qualify incoming customer leads (approve or reject with a reason).
- Manage marketplace categories, packages, subscriptions, and audit logs.

## Application Structure

```text
GrowMeOnline/
├── public/                      # Static assets
├── src/
│   ├── components/
│   │   ├── admin/               # Administration UI
│   │   ├── customer/            # Customer marketplace and enquiry UI
│   │   ├── landing/              # Landing page sections and navigation
│   │   ├── supplier/             # Supplier portal UI
│   │   └── ui/                   # Shared UI components
│   ├── hooks/                    # Shared React hooks
│   ├── integrations/supabase/    # Supabase clients, middleware, and types
│   ├── lib/                      # Application services and business logic
│   ├── routes/                   # TanStack Start file-based routes
│   ├── routeTree.gen.ts          # Generated route tree
│   └── styles.css                # Global styles
├── supabase/                     # Supabase project configuration
├── package.json
└── README.md
```

### Main routes

| Area                    | Routes                                                                                                                                                                                                                          |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Public                  | `/`, `/suppliers`, `/suppliers/$slug`, `/pricing`                                                                                                                                                                               |
| Customer authentication | `/login`, `/forgot-password`, `/reset-password`                                                                                                                                                                                 |
| Supplier                | `/supplier/signup`, `/supplier/dashboard`, `/supplier/profile`, `/supplier/enquiries`, `/supplier/reviews`, `/supplier/analytics`, `/supplier/subscription`, `/supplier/checkout`, `/supplier/settings`                         |
| Administration          | `/admin/login`, `/admin/dashboard`, `/admin/suppliers`, `/admin/verification`, `/admin/categories`, `/admin/packages`, `/admin/enquiries`, `/admin/subscriptions`, `/admin/audit-log`                                           |
| Integrations            | `/mcp`, `/.well-known/oauth-protected-resource`                                                                                                                                                                                 |

Routes are generated from files under `src/routes/`. See [src/routes/README.md](./src/routes/README.md) for routing conventions. Do not edit `src/routeTree.gen.ts` by hand.

## Technology Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS 4, Radix UI
- **Routing and server rendering:** TanStack Start and TanStack Router
- **Data fetching:** TanStack Query
- **Backend services:** Supabase Postgres, Auth, Storage, and Edge Functions
- **Payments:** Yoco (hosted checkout + signature-verified webhook)
- **Lead inbox:** Chatwoot ("Growmeonline leads" inbox, best-effort forwarding)
- **Forms and validation:** React Hook Form and Zod
- **Build and development:** Vite

## Getting Started

These steps run the code on a Windows PC in Claude Code while keeping the existing Lovable Cloud backend. No database or account migration is needed.

### Prerequisites

- Git for Windows
- A current Node.js LTS release, including npm
- Claude Code
- Access to this GitHub repository

### 1. Clone and install

Open PowerShell in the folder where you keep development projects:

```powershell
git clone https://github.com/Mthoko001/GrowMeOnline.git
cd GrowMeOnline
npm install
```

Open the `GrowMeOnline` folder in Claude Code.

### 2. Configure the local environment

Create your private local configuration from the template:

```powershell
Copy-Item .env.example .env
```

Ask Claude Code to fill in `.env` using the existing backend connection settings. For the current backend, the public fallback values in `vite.config.ts` can supply both the matching server entries and the `VITE_` entries. Do not invent credentials or commit `.env`; Git already ignores it.

The required entries are:

```dotenv
SUPABASE_URL=
SUPABASE_PUBLISHABLE_KEY=
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
VITE_SUPABASE_PROJECT_ID=
```

The Chatwoot and Yoco entries in `.env.example` are optional. Configure them only when you have those services' own credentials and need to test their integrations locally. Private integration values must remain unprefixed and server-only; never place them in `VITE_` variables.

### 3. Start the app

```powershell
npm run dev
```

Open the local address printed in the terminal. Stop the server with `Ctrl+C` when finished.

### Local sign-in

Email confirmation and Google sign-in must be allowed to return to the local app. Add the following callback to the backend's allowed authentication redirect URLs, replacing the origin with the exact address printed by `npm run dev`:

```text
http://localhost:YOUR_PORT/auth/callback
```

Keep all existing preview and production callback entries. On Lovable Cloud, ask the Lovable project to allow the exact local callback URL; no authentication code changes are required.

### Local limitations and safety

- The local app uses the existing live backend. Writes affect real marketplace data, so use test accounts and test records.
- Managed Lovable AI and email credentials cannot be exported for local server code. Test AI description suggestions and managed email delivery in Lovable Preview or the published app.
- Some privileged server operations depend on credentials available only in the managed environment. The unavailable privileged backend key is not required for the setup template and should not be requested or fabricated.
- Without optional Chatwoot or Yoco credentials, their corresponding integration calls are unavailable locally. Other pages and ordinary account flows can still be developed.

## Available Scripts

| Command                    | Description                          |
| -------------------------- | ------------------------------------ |
| `npm run dev`              | Start the local development server   |
| `npm run build`            | Create a production build            |
| `npm run build:dev`        | Create a development-mode build      |
| `npm run preview`          | Preview the production build locally |
| `npm run lint`             | Run ESLint                           |
| `npx vitest run`           | Run the existing automated tests     |

## Supabase Data

The generated database types in `src/integrations/supabase/types.ts` describe the application's current data model, including supplier accounts and profiles, categories, enquiries (with lead-review status and rejection reasons), subscriptions, and admin accounts. Database access is implemented in `src/integrations/supabase/` and application services under `src/lib/`.

Configure and secure the Supabase project independently of the frontend. In particular, use appropriate Row Level Security policies and storage policies for customer, supplier, and administrator data. Do not rely on client-side checks as authorization — the free-lead quota and lead-visibility rules are also enforced in the database itself.

## Contributing

1. Create a focused feature branch.
2. Make and verify the change locally.
3. Run `npx vitest run`, `npm run lint`, and `npm run build` when appropriate.
4. Commit only the intended source files; never commit `.env`.
5. Push the branch and open a pull request into `main`, describing the change and any required backend configuration or migration.

```powershell
git checkout -b feature/my-change
git add .
git commit -m "Describe your change"
git push origin feature/my-change
```

Before running `git add .`, check `git status` and exclude any unintended files. Open the pull request on GitHub after the branch is pushed.

---

GrowMeOnline helps customers connect with trusted local businesses and gives suppliers the tools to build their presence and manage new enquiries.

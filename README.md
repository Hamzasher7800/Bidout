# BidOut — B2B Procurement & Bidding Platform

A responsive **Next.js 14 (App Router) + TypeScript + Tailwind CSS** implementation of the
BidOut Figma design. Built with a clean, reusable component architecture and a full,
navigable app flow from login through bid creation, management and messaging.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
# or
npm run build && npm start
```

## App flow (start → end)

1. **Login** (`/login`) → password show/hide, `Forgot password?` → **Forgot Password** (`/forgot-password`)
2. Submit → **Dashboard** (`/`) — Active Bids, Active Shipments, Activity feed, Map, LinkedIn card
3. **Create a bid** via the green `+` in the top bar → **Create Bid wizard** (`/bids/create`)
   with tabs: Bid Detail · Supplier Invitation · Team Members · Line Items · Attachments · Questions
4. **View Bids** (`/bids`) — All Bids / Draft Bids with Open/Close tabs + search
5. **Bid detail** (`/bids/[id]`) — buyer "Receiving Bids" view: details, invited suppliers,
   team, line items, attachments, questions + submission/chat/broadcast/Q&A/audit tabs
6. **Messages** (`/messages`) — two-pane chat (list ↔ conversation), mobile-aware
7. **Admin**: **Manage Users** (`/manage-users`, add/disable + modal), **Manage Modules**
   (`/manage-modules`, feature toggles)
8. **Profile**: **Edit Profile** (`/profile`), **Edit Corporate Profile** (`/profile/corporate`)
9. Secondary nav destinations: Shipments, OFS Suppliers, Public RFx's, Invoices, Reporting

## Architecture

```
src/
├── app/
│   ├── (auth)/            # minimal layout — login, forgot-password
│   ├── (app)/             # AppShell layout (sidebar + topbar)
│   │   ├── page.tsx       # Dashboard
│   │   ├── bids/          # list, create wizard, [id] detail
│   │   ├── messages/ manage-users/ manage-modules/ profile/ ...
│   ├── layout.tsx         # Poppins font + global metadata
│   └── globals.css
├── components/
│   ├── ui/                # Button, Input, Select, Card, DataTable, Tag, Avatar,
│   │                        Tabs, Toggle, Radio, SearchInput, Logo, EmptyState
│   ├── layout/            # AppShell, Sidebar, Topbar, nav-items (responsive drawer)
│   ├── auth/              # AuthSplit (split-screen hero)
│   ├── dashboard/         # BidTable, ActivityFeed, MapCard, LinkedInCard, SectionHeader
│   ├── bids/              # AllBidsView, BidDetailView, create/* wizard steps
│   ├── messages/          # ChatView
│   └── admin/             # ManageUsersView, ManageModulesView
└── lib/
    ├── data.ts            # centralised mock data driving every screen
    └── utils.ts           # cn() classname helper, initials()
```

### Design system (from Figma variables)

| Token | Value | Usage |
|-------|-------|-------|
| Primary | `#0D9648` | brand green — CTAs, active nav, accents |
| Secondary | `#0D1139` | navy — headings, dark buttons |
| Gray 1–4 | `#FBFBFB … #959595` | surfaces, borders, muted text |

Defined as Tailwind tokens in `tailwind.config.ts`. Typeface: **Poppins** (via `next/font`).
Icons: **lucide-react** (line style matching the design).

### Responsiveness

- **Desktop (≥1024px):** fixed sidebar + top bar + multi-column content.
- **Mobile/tablet:** sidebar collapses into a slide-in drawer (hamburger); the dashboard,
  wizard and admin views stack into a single column; wide tables scroll horizontally;
  the chat switches between conversation list and thread. Verified at 375px.

## Notes

This is a front-end prototype: authentication and persistence are mocked (`src/lib/data.ts`),
so any credentials on the login screen proceed to the dashboard.

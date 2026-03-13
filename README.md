# 🎫 BandAccess — QR Wristband Facility Management System

> Universal access & billing system for hotels, events, gaming centers, and entertainment spaces. One wristband, unlimited possibilities.

---

## 📸 Screenshots

### 🏠 Landing Page — Hero
![Home Hero](./public/home-hero.png)

### 🏨 Use Cases
![Home Use Cases](./public/home-usecases.png)

### ⚙️ Services — Hero
![Services Hero](./public/services-hero.png)

### 🛠️ Core Services
![Core Services](./public/services-core.png)

### 🔄 How It Works
![How It Works](./public/services-howitworks.png)

### 💰 Pricing Plans
![Pricing](./public/pricing.png)

### 📊 Feature Comparison
![Pricing Comparison](./public/pricing-compare.png)

### 🔐 Admin Login
![Login](./public/login.png)

### 📈 Dashboard — Overview
![Dashboard Overview](./public/dashboard-overview.png)

### 👤 Dashboard — Profile / Account Settings
![Dashboard Profile](./public/dashboard-profile.png)

### 🎨 Dashboard — Pass Customization
![Pass Customization](./public/dashboard-pass-customization.png)

### 📉 Dashboard — Reports & Analytics
![Dashboard Reports](./public/dashboard-reports.png)

### 🔲 Guest QR Access Pass
![Guest QR Pass](./public/dashboard-guest-qr.png)

---

## 🚀 Features

- **QR Wristband Management** — Issue, track, and deactivate secure QR wristbands for guests
- **Facility Access Scanning** — Real-time QR validation at entry points with capacity checks
- **Consolidated Billing** — All charges auto-tracked per wristband; single checkout
- **Real-time Notifications** — Instant push/email alerts for charges and access events
- **Guest Self-Check Balance** — Guests scan their own band to view charges; no login needed
- **Advanced Analytics & Reports** — Revenue, guest trends, daily scans — all in one dashboard
- **Dynamic Pricing Rules** — Peak/off-peak pricing, discounts, loyalty tiers
- **Multi-Role Admin Tools** — Owner, manager, and staff permission levels
- **Offline Scanning Support** — Syncs when connection is restored
- **Pass Customization** — Custom colors, logo, and branding on printed wristband strips
- **Multi-facility Management** — Manage multiple venues from one dashboard

---

## 🏗️ Tech Stack

### Frontend
- **React** with **TypeScript**
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **React Router DOM** for navigation
- **Axios** for API calls

### Key Pages
| Page | File | Description |
|------|------|-------------|
| Home | `Home.tsx` | Landing page with hero, how-it-works, features, use cases |
| Services | `Services.tsx` | Detailed service breakdown with 3D band canvas |
| Pricing | `Pricing.tsx` | Plan cards + full feature comparison table |
| Login | `Login.tsx` | Admin authentication with JWT |
| Dashboard | `Dashboard.tsx` | Admin panel — overview, guests, billing, reports |

---

## 📁 Project Structure

```
src/
├── pages/
│   ├── Home.tsx
│   ├── Services.tsx
│   ├── Pricing.tsx
│   ├── Login.tsx
│   └── Dashboard.tsx
├── components/
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── SectionWrapper.tsx
│   ├── InputField.tsx
│   ├── PricingCard.tsx
│   ├── IphoneModel.tsx
│   └── BandCanvas.tsx
└── api/
    └── api.ts
```

---

## 🔑 Authentication Flow

1. Admin logs in via `/login` with email & password
2. On success, JWT `access_token` is stored in `localStorage`
3. Hotel info is stored and used to build the dashboard route: `/{hotel-name-slug}/dashboard`
4. Protected routes require a valid token

---

## 🎫 How It Works

```
Guest Check-in
     │
     ▼
Issue QR Wristband  ──►  Linked to guest profile + payment method
     │
     ▼
Scan at Facility Entry  ──►  Validates access, logs entry, adds charges
     │
     ▼
All Charges Tracked in Real-time
     │
     ▼
Single Consolidated Checkout  ──►  Receipt generated & emailed
```

---

## 💳 Pricing Plans

| Plan | Price | Guests | Key Features |
|------|-------|--------|-------------|
| **Starter** | $29/mo | Up to 200 | Basic QR, real-time billing, email support |
| **Professional** | $79/mo | Up to 1,000 | Offline scanning, dynamic pricing, API access |
| **Enterprise** | Custom | Unlimited | White-label, custom integrations, 24/7 support |

> 14-day free trial. No credit card required.

---

## 🏨 Target Industries

- 🏨 **Hotels & Resorts** — Pool, spa, room service, amenities
- 🎮 **Gaming Centers** — Session tracking, food orders, equipment rentals
- 🎪 **Event Venues** — Multi-day zone access, merchandise, F&B
- 🌊 **Water Parks** — Cashless experience for food, lockers, attractions

---

## 📊 Stats

| Metric | Value |
|--------|-------|
| Active Facilities | 500+ |
| Daily Scans | 50K+ |
| Uptime | 99.9% |
| Avg Scan Time | 0.3s |

---

## ⚙️ Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## 📄 License

© 2026 BandAccess. All rights reserved.
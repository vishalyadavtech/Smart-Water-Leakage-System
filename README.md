# AquaGuard — Smart Water Leakage Reporting & Monitoring System

**AquaGuard** is a smart-city municipal water leakage reporting, IoT sensor monitoring, and field maintenance workflow platform. It connects **Citizens**, **Municipal Administrators**, and **Field Maintenance Vendors (Team Alpha & Team Beta)** into a unified real-time portal to detect, dispatch, repair, and verify urban water pipeline leaks.

---

## Screenshots

### 1. Landing Page & Live SCADA Pipeline Simulation
![AquaGuard Landing Page](screenshots/landing-page.png)

### 2. Citizen Dashboard (Vishal Yadav)
![Citizen Dashboard](screenshots/citizen-dashboard.png)

### 3. Admin Command Center & Vendor Dispatch Board
![Admin Dashboard](screenshots/admin-dashboard.png)

### 4. Vendor Maintenance Dashboard (Team Alpha & Team Beta)
![Vendor Dashboard](screenshots/vendor-dashboard.png)

### 5. Live GIS Water Grid Map
![Live GIS Map](screenshots/live-gis-map.png)

---

## End-to-End Complaint Workflow

```text
Submitted (Citizen)
   ↓
Admin Review (Approve / Reject with Reason)
   ↓
Vendor Assigned (Team Alpha or Team Beta)
   ↓
Accepted → Team On The Way → Repair In Progress
   ↓
Before/After Photos & Repair Notes → Repair Completed
   ↓
Admin Verification (Verify & Close → Resolved, or Reopen for Rework)
```

### Key Features
- **Citizen Portal**: Submit leakage reports with GPS coordinates, severity, description, and photo evidence; generate unique complaint IDs (e.g., `WL-2026-1049`); track live progress timelines.
- **Admin Command Center**: Review new citizen reports, approve or reject with mandatory reason, assign jobs to **Team Alpha** (Rapid Response) or **Team Beta** (Heavy Mainline), and verify completed repairs using before-and-after photos.
- **Vendor Maintenance Dashboard**: Multi-vendor account isolation (`Team Alpha` vs `Team Beta`), step-by-step job lifecycle actions (`Accept Job`, `Start Travel`, `Start Repair`, `Photos & Finish`), and repair logs.
- **IoT Sensor Monitoring & Live GIS Map**: Monitor simulated acoustic, flow-rate, and pressure sensors across the municipal grid with automated burst alerts.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide React, Motion
- **State & Persistence**: React Context API (`AppContext`) + Browser `localStorage` (persists across reloads with zero external database setup required)
- **Server / Tooling**: Node.js, Express, `tsx`

---

## Project Structure

```text
Smart-Water-Leakage-System/
├── screenshots/                 # App screenshots for documentation
├── src/
│   ├── components/
│   │   ├── admin/               # Admin dashboard & complaint review modal
│   │   ├── alerts/              # Automated burst alerts center
│   │   ├── auth/                # Login & role authentication modal
│   │   ├── citizen/             # Citizen dashboard, report form & tracker
│   │   ├── landing/             # Landing page & SCADA pipeline simulator
│   │   ├── layout/              # Header, sidebar & quick persona switcher
│   │   ├── maintenance/         # Vendor dashboard, Team Alpha/Beta guide & modals
│   │   ├── map/                 # Interactive GIS water grid map
│   │   ├── profile/             # User profile & settings
│   │   └── sensors/             # IoT sensor telemetry dashboard
│   ├── context/AppContext.tsx   # Shared application state & workflow engine
│   ├── services/dataService.ts  # Seed data (users, complaints, vendors, sensors)
│   └── types/index.ts           # TypeScript interfaces
├── .env.example                 # Example environment variables
├── index.html                   # App entry HTML
├── package.json                 # Dependencies & scripts
└── vite.config.ts               # Vite configuration
```

---

## How to Clone and Run on Another PC

### 1. Prerequisites
Make sure the following are installed on your computer:
- **Node.js** (v18 or higher) — [Download Node.js](https://nodejs.org/)
- **Git** — [Download Git](https://git-scm.com/)

Verify installation in your terminal or Command Prompt:
```bash
node -v
npm -v
git --version
```

### 2. Clone the Repository
```bash
git clone https://github.com/vishalyadavtech/Smart-Water-Leakage-System.git
cd Smart-Water-Leakage-System
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Environment Variables (Optional)
The core application runs out of the box without any external keys. If you want to configure environment variables, copy the example file:
```bash
# On macOS / Linux
cp .env.example .env

# On Windows (Command Prompt)
copy .env.example .env
```

### 5. Start the Development Server
```bash
npm run dev
```

Once started, open your browser and go to:
```text
http://localhost:3000
```

---

## Other Useful Commands

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local development server on port `3000` |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type-checking (`tsc --noEmit`) |

---

## Demo Personas & Quick Role Switching

Use the **Role** switcher in the top header (or Sign In) to test the complete workflow across all roles without needing separate accounts:

| Role | Name | Email | Password |
| :--- | :--- | :--- | :--- |
| **Citizen** | Vishal Yadav | `vishalyadav274731@gmail.com` | `citizen123` |
| **Admin Officer** | Dr. Rajesh Kulkarni (MBMC) | `admin@aquaguard.com` | `admin123` |
| **Vendor (Team Alpha / Beta)** | Anil Jadhav / Suresh Patel | `vendor@aquaguard.com` | `vendor123` |

---

## Troubleshooting

- **Port 3000 is already in use**: Stop any other app running on port 3000, or run `npx vite --port=3001`.
- **`npm install` fails**: Delete `node_modules` and `package-lock.json` (if present), ensure Node.js v18+ is installed, and run `npm install` again.
- **Reset demo data**: Clear your browser's `localStorage` for `localhost:3000` to restore the default seed complaints and sensor readings.

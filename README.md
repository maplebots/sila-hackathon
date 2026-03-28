# BC HealthTriage AI — Intelligent Patient Routing

**Track 1: Clinical AI** | Healthcare AI Hackathon 2026 | UVic Engineering

## Problem Statement

BC's healthcare system struggles with inefficient patient routing. Patients calling health lines face long waits, inconsistent triage, and often end up at the wrong facility — overwhelming ERs while urgent care centres sit underutilized.

## Solution

An AI-powered triage dashboard that simulates 6 simultaneous patient calls to the BC health line, each handled by an AI voice assistant that:

- Verifies patient identity via BC health card
- Retrieves Synthea health records (conditions, medications, labs, vitals)
- Conducts real-time symptom assessment through natural conversation
- Routes patients to 1 of 5 care levels using a scoring engine (0-100)

### Five Care Levels

1. **Emergency Department** — Critical/life-threatening
2. **Urgent Primary Care Centre (UPCC)** — Same-day assessment needed
3. **Family Doctor** — Non-urgent follow-up
4. **Community Pharmacist** — OTC/medication guidance
5. **8-1-1 Nurse Line** — Self-care with guidance

### Six Demo Scenarios

| Patient | Complaint | Routing |
|---------|-----------|---------|
| Margaret Johnson (51F) | Acute chest pain | ER (Level 1) |
| Jose Ramirez (27M) | Ankle injury, insists on ER | ER Override |
| Tiffany Liu (62F) | Persistent abdominal pain | Urgent Care (UPCC) |
| Peter Callahan (44M) | Recurring headaches | Family Doctor |
| Anna Hall (24F) | Seasonal allergies | Pharmacist |
| Lee Jackson (18M) | Cold symptoms | 8-1-1 Nurse Line |

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, Leaflet/OpenStreetMap
- **Backend**: Node.js, Express, Socket.IO
- **Data**: Synthea synthetic patient records (demographics, encounters, medications, labs, vitals)
- **AI**: Triage scoring engine with 5-level classification and facility matching
- **Maps**: Leaflet with CartoDB dark tiles, Victoria BC facilities with real coordinates

## How to Run

```bash
# Install dependencies
npm install

# Run frontend only (client-side simulation)
npm run dev:client

# Run full stack (frontend + backend with WebSocket)
npm run dev

# Production build
npm run build
```

Open http://localhost:5173 in your browser.

## Presentation

The 5-minute presentation deck is included: `BC-HealthTriage-AI-Presentation.pptx`

## Data Sources

- Synthea synthetic patient records (provided hackathon dataset)
- Victoria BC health facility locations (real coordinates)
- BC health card format and triage protocols
# sila-hackathon

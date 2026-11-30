# Awaaz Clinic

A voice-first clinic appointment booking prototype for people in India who prefer speaking in a local language or find app navigation difficult.

## Run with Docker
```bash
docker compose up --build
```
Open http://localhost:3000

## Run locally
```bash
npm install
npm run start -- --port 3000
```

## Prototype behavior
- Select English, Tamil, or Hindi.
- Use browser speech recognition where supported, or type a request.
- Parses doctor type, locality, and simple date/time phrases using local rules.
- Lists sample clinic availability and supports spoken or clicked selection.
- Confirms the appointment and creates a demo booking reference.
- No external API key required. Clinic data and bookings are demo-only.

## Privacy and limitations
Do not enter sensitive medical information. This prototype does not provide medical advice and does not book real clinic appointments. Browser speech recognition availability and language support depend on the browser/device. Use the text fallback if speech recognition is unavailable.

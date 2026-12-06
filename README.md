# Travel Safety Risk Prediction System (SafeRoute AI)

A web-based centralized travel safety and risk intelligence platform that aggregates live weather metrics, health advisories, and political risk indicators to help travelers plan safely.

## Features
- **Destination Risk Search & Live Weather Integration:** Fetches real-time weather and wind conditions via the Open-Meteo API alongside global geocoding.
- **Categorized Risk Dashboard:** Displays overall safety scores and severity ratings (`Low`, `Moderate`, `High`) across Weather, Health, and Political categories.
- **Travel Plan & Checklist Manager:** Allows travelers to save upcoming trips and track destination-specific safety checklists.
- **Alert & Notification Center:** Live alert feed and customizable notification subscription settings.
- **Historical Risk Tracking:** Structured log of past travel safety advisories.
- **Admin Monitoring Panel:** Role-based panel enabling administrators to broadcast real-time manual risk alerts.

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **External APIs:** Open-Meteo Weather & Geocoding APIs
- **State Persistence:** Browser LocalStorage
- **Deployment:** Vercel
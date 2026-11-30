# Voice Khata

A hands-free, voice-first credit (`udhar`) and payment ledger web application designed for Indian kirana store owners and local merchants.

## Key Features
- **Voice-First Ledger Entry:** Record credit (`udhar`), payments, and split transactions (partial payment + credit) using speech (`Web Speech API`) with spoken voice replies (`SpeechSynthesis`).
- **Hands-Free Mode:** Default hands-free toggle with speaking lock so the microphone starts listening only after the app finishes speaking.
- **Same-Name Disambiguation & Follow-Up Prompts:** Asks whether a matching customer name is the same person or a new person, clarifies missing amount/type, and asks what items were taken on credit.
- **Hindi & English UI Support:** Switch between Hindi (`hi-IN`) and English (`en-IN`) for labels, prompts, and voice responses.
- **Clear Color Coding & Timestamps:** Displays credit/due balances in red and payments/settled amounts in green without negative signs, along with date and time stamps on entries.
- **Undo Support:** Revert the last recorded entry with one click.

## Project Structure
```text
Voice-Khata/
├── index.html
├── style.css
├── app.js
├── logo.png
├── Dockerfile
├── docker-compose.yml
└── README.md
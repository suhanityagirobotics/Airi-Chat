# AIRI — Emotionally Supportive AI Companion

AIRI is an experimental mobile chatbot project exploring natural, context-aware and emotionally supportive conversations. I started it as a personal project to combine my interest in artificial intelligence with mobile application development and human-centred interaction.

The repository contains an Expo / React Native application, an early chat interface and a companion-style Discover screen. The AI integration is being moved behind a secure backend before it is considered usable.

## Project goals

- Create a calm, welcoming chat experience.
- Support multilingual conversations, including Hindi and Hinglish, through the language model.
- Pass recent conversation context to the AI service.
- Explore future features such as journaling, breathing guidance and mood reflection.
- Learn how to connect a mobile app to an AI API safely.

## Current implementation

| Area | Current status |
|---|---|
| Expo / React Native navigation | Implemented |
| Chat interface and local message state | Implemented |
| Loading, error and empty-response handling | Implemented in the client |
| OpenRouter model connection | Requires a secure backend endpoint |
| Conversation persistence | Not implemented |
| Image upload | Planned, not implemented |
| Journaling and mood tracking | Product concepts only |
| Voice interaction | Planned |

## Technology

- React Native
- Expo SDK 54
- Expo Router
- TypeScript
- OpenRouter as the intended model provider

## Run locally

```bash
npm install
npx expo start
```

Open the app with Expo Go or an emulator. Available platform scripts are listed in package.json.

## AI service configuration and security

The mobile client reads its service endpoint from:

```env
EXPO_PUBLIC_AIRI_API_URL=https://your-backend.example.com/api/chat
```

The endpoint should accept a POST request with a JSON body containing a `messages` array of `{ role, content }` objects and return JSON in this form:

```json
{ "reply": "AIRI's response" }
```

**Never put an OpenRouter API key in the mobile app or a public repository.** The provider key must be stored as a server-side environment secret and used by a backend service. A value with the `EXPO_PUBLIC_` prefix is bundled into the client and is not secret.

A previous version of this repository contained a provider key in client-side code. It should be considered exposed and revoked in the provider dashboard. This repository update removes that client-side credential; it does not revoke the key or create the backend.

## Responsible design

AIRI is intended as a supportive conversation companion, not a therapist, medical service or crisis-response system. It should avoid diagnosing users, making treatment claims or encouraging dependence. A real release needs clear privacy disclosures, consent, data-retention controls and appropriate escalation guidance for urgent safety situations.

## Roadmap

1. Build and deploy a backend that holds the provider key securely.
2. Connect the mobile chat to the backend and test common API failures.
3. Add local conversation history with a clear delete option.
4. Implement journaling and optional mood check-ins with privacy controls.
5. Explore image input and voice interaction after the core experience is stable.

## About

**Suhani Tyagi**  
Applied Artificial Intelligence, VILNIUS TECH

[GitHub](https://github.com/suhanityagirobotics) · [LinkedIn](https://www.linkedin.com/in/suhanityagi06/)

---

*Personal project exploring AI-assisted conversation, mobile development and human-centred interaction.*

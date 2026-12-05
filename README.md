# Mengede — My Safe Path

A free, private safety-education prototype for women in Ethiopia who are preparing to look for work at home or abroad. The app is in English, Amharic, Afaan Oromo and Tigrinya, and is built mobile-first.

## What works without any paid service

- Six short lessons, a ten-question quiz, a sample agency directory and a sample support directory.
- **Berhan**, an AI assistant for plain questions about offers, fees, contracts and passports.
- An AI-assisted offer pattern check that explains warning signs without pretending to verify an agency.
- Read-aloud with the browser's built-in `speechSynthesis`, and voice typing where `SpeechRecognition` is available.
- A local knowledge-base fallback when the free AI endpoint is unreachable, so the assistant still gives short safety guidance.
- Lesson progress and best quiz score saved in `localStorage` only. No account, no analytics, no ads.

## Free AI provider

The assistant uses **Pollinations** (`openai-fast`) through a same-origin Vite middleware in `server.ts`. If the middleware is not available — for example on a static preview — the browser calls the same keyless endpoint directly, then falls back to the local guidance.

No API key is required and no secret is committed. The endpoint is free and anonymous, so availability and rate limits can change. At the time of writing the anonymous tier allows roughly **one reply every 45 seconds per IP**; the app detects that response, pauses AI calls for the stated window, and shows the curated offline guidance instead of leaving the chat spinning. The local fallback is part of the product, not an afterthought.

## Deploying

`npm run build` produces a static `dist/` folder. That build has no server-side API, so the assistant calls Pollinations directly from the browser (CORS is permitted) and falls back to the local guide when the free tier is busy. Hosts that serve a single-page app must rewrite unknown paths to `index.html`; otherwise `/learn`, `/quiz` and the other routes will 404 on refresh.

For the same-origin proxy, run the Node/Vite server (`npm run dev`, `npm run preview`) or mount `handleAssistantApi` in an equivalent Node host. The proxy keeps the browser from talking to a third party directly, but it is not required for a static deployment to function.

The AI never receives data from the lesson/quiz progress stores. Only the text a person chooses to type into the chat or the offer check is sent to the provider. The UI tells people not to type names, ID numbers, addresses or passport details.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (default `http://localhost:3000`).

```bash
npm run typecheck
npm run build
npm run preview
```

`vite preview` also attaches the free-AI middleware through `server.ts`.

## Project layout

```
server.ts                  Free AI middleware (Pollinations, rate limit, validation)
src/lib/freeAi.ts          Shared free-AI transport + direct browser fallback
src/lib/aiPrompts.ts       Safety rules and prompts used by server and client
src/lib/assistantApi.ts    Typed chat / drama / offer-check API + offline guidance
src/lib/useSpeech.ts       Browser speech synthesis
src/lib/useDictation.ts    Browser speech recognition
src/lib/progress.ts        Local lesson and quiz progress
src/pages/                 Home, Learn, Agency check, Quiz, Support, About, Privacy
src/data/                  Lessons, quiz questions, sample directory data
src/strings.ts             English, Amharic and Afaan Oromo UI strings
src/strings.ti.ts          Tigrinya overlay (falls back to English for missing keys)
```

## Safety and content limits

- This is education, not legal advice, emergency response, police reporting, or an official verification service.
- No agency in the sample directory is a real organisation. A missing entry is not a safety verdict.
- The support directory publishes **no phone numbers**. Every entry stays unverified until a named reviewer checks it against an official source and records the date.
- The AI is told never to invent contact details, never to claim it can detect a trafficker, and never to guarantee safety.
- Amharic and Afaan Oromo safety text is a draft awaiting review by native-speaking community reviewers. Tigrinya uses English fallback in this prototype.

## Design notes

The home screen uses original SVG route artwork and CSS, not stock photography or generated imagery. It shows real local progress rather than a pricing table or a plan gate. There is no subscription tier, no voucher system and no fake partnership address.

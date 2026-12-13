# Rise · Life Solutions 🌅

One codebase that runs as a **website**, installs on phones as a **home-screen app**, and builds into native **iOS and Android** apps.

**GitHub:** https://github.com/arkinfotech24/Rise-App · default branch: **`master`** (always use `master`, not `main`).

## What's inside

| Feature | What it does |
|---|---|
| **Age-adaptive** | Kid / Teen / Adult / Senior modes change which topics appear and the daily actions. Seniors get large text by default. Text size goes up to Extra large. |
| **17 life challenges** | Phone/social media, gaming, smoking/vaping, alcohol, drugs, gambling, porn, food, stress, sleep, loneliness, low mood, money, focus, bullying, health, grief. Each has clear steps and "swap" ideas. |
| **Addiction streaks** | Days-free counter, money saved, milestones (1, 3, 7, 14, 30, 60, 90, 180, 365 days), a kind "I slipped" flow that keeps your best record. |
| **🆘 Help button** | Always on screen: a big "call your emergency number" button for the user's country, police / ambulance / fire, the local crisis line, findahelpline.com for anywhere else, plus breathing and urge-surfing tools. |
| **Classical reminders 🎻** | Ode to Joy, Für Elise, Canon in D, Eine kleine Nachtmusik, Morning Mood. All public-domain compositions, synthesized in code. Each reminder can carry a verse matched to the user's answers, different every day. |
| **Daily wellbeing** | Mood check-in, gratitude journal, daily quote, small daily wins. |
| **Built to spread** | Share buttons on streaks and milestones, plus "Invite someone who needs this". |
| **📖 Your sacred text** | A short questionnaire (faith, "what's on your heart", and your own words) picks passages to match. Christians get the Bible (World English Bible); Muslims the Qur'an (Pickthall); Jewish users the Tanakh (JPS 1917); plus Bhagavad Gita, Dhammapada, Guru Granth Sahib and Tao Te Ching. "Another faith" lets users add passages from their own book. Others get words of wisdom. |
| **💬 Tell me what's going on** | Users type their situation in plain words. Rise answers with a matching verse **and** practical steps from the matching challenge. Words that suggest someone may be in danger open the crisis-help screen first. |
| **🌐 Any language** | 123 languages in the picker (Europe, Middle East, Asia, Africa, the Americas and the Pacific), with right-to-left layout for Arabic, Hebrew, Yiddish, Persian, Urdu, Pashto, Kurdish (Sorani), Sindhi and Dhivehi. See *Languages* below. |
| **🎙️ Anita & 💬 Caleb (AI assistants)** | **Anita** is the voice assistant: tap the big microphone, talk, and she answers out loud. **Caleb** is the text chatbot. Switch between them at the top of the chat. Both are powered by Claude. Replies in the user's language, adapts to age and faith, gives practical steps plus a matching verse. Crisis words open the help lines first. Without a server or API key it still answers from the built-in offline guide. |
| **🎙️ Anita's voice** | Tap 🎤 and speak; Anita answers out loud in a **female voice with the accent of the user's country** (e.g. English + Nigeria → en-NG, Spanish + Mexico → es-MX, French + Canada → fr-CA). It picks the best female voice installed on the phone or computer and falls back to the nearest one for that language. 🔊 on any reply reads it aloud. Seniors get a slightly slower voice. Caleb's replies can also be read aloud (🔊), in a male voice. |
| **📞 Your hotline** | "Talk to a real person" on the dashboard and in chat: Call, Text, WhatsApp, Live chat and Email buttons from your settings, plus a call-back request form that goes to your team. |
| **🌙 Dark mode** | Light, Dark, or Match my phone. Toggle on the dashboard header or under *Me*. |
| **🚨 Emergency numbers** | Police, ambulance, fire and crisis lines for 95+ countries. State/province pickers for the US, Canada, Mexico, UK, Australia, India, Nigeria, Brazil, Germany, South Africa and the Philippines. County/city box with "local non-emergency number" and "nearest hospital" lookups, and "Use my location" to fill it all in. Lives in `www/emergency.js`. |
| **👤 Sign in (optional accounts)** | A **Sign in** tab: create a free account with email and password, Google or Apple. Backs up streaks, journal, reminders and verses, and syncs them across phone, tablet and computer. Includes password reset, a parent/guardian check for kids, **Delete my account** (required by the app stores) and a privacy policy (`www/privacy.html`). "Continue without an account" stays available. Runs in demo mode (accounts saved on the device only) until you connect Supabase. |
| **Private** | Without an account, everything stays on the device. With one, the user's data is stored in their own private row, protected by Row Level Security. Chat messages (for AI replies) and call-back requests go to your server. Edit `www/privacy.html` before launch. |

## Project layout

```
.github/workflows/    Auto-publishes www/ to GitHub Pages
.env.example          Settings template (copy to .env, never commit .env)
server/server.js      AI assistant + hotline call-back server (no packages)
www/index.html        The whole app (HTML + CSS + JS, no build step)
www/scripture.js      Faiths, questionnaire topics, passages and matching
www/i18n.js           Translation into any language
www/emergency.js      Emergency & crisis numbers by country / state, local finder
www/auth.js           Optional accounts: sign up / sign in / sync / delete
www/privacy.html      Privacy policy (edit before launch)
supabase/schema.sql   Account database with Row Level Security
www/sw.js             Offline support and notification clicks
www/manifest.json     Makes it installable
www/sounds/*.wav      Classical tunes for native notifications
tools/make_sounds.py  Regenerates the .wav files
capacitor.config.json Native app settings
```

## 0. Put it on GitHub

```bash
cd rise
git init
git add .
git commit -m "Rise: first version"
git branch -M master
git remote add origin https://github.com/arkinfotech24/Rise-App.git   # create an empty repo on github.com first
git push -u origin master
```

**Free live website:** on GitHub, open the repo's *Settings → Pages* and set *Source* to **GitHub Actions**. Every push to `master` then publishes the app at `https://arkinfotech24.github.io/Rise-App/` (see `.github/workflows/pages.yml`). GitHub Pages hosts the app only; the AI assistant and hotline call-backs need `server/server.js` running on a Node host (the app falls back to its offline guide without it).

**Keep secrets out of GitHub:** never put your API key in the code. `.gitignore` already blocks `.env` files and call-back data. Copy `.env.example` to `.env` for local use, and add the key in your host's settings.

## 1. Run it in a browser

```bash
npm start            # then open http://localhost:8080
```

## Connect the AI assistant and your hotline

1. **AI:** get an API key at console.anthropic.com, then run
   `ANTHROPIC_API_KEY=sk-ant-... npm start`. Default model is `claude-haiku-5-5` (fast, low cost); change with `RISE_MODEL`.
2. **Hotline buttons:** at the top of `www/index.html`, fill in `RISE_CONFIG.hotline` (phone, sms, whatsapp, chatUrl, email, hours).
3. **Call-back requests** are saved to `server/data/callbacks.jsonl` and printed in the server log (marked URGENT if the note sounds like a crisis). Set `HOTLINE_WEBHOOK` to a Slack, Teams, Zapier or CRM webhook URL so your team gets each request instantly.
4. **Phone apps:** set `aiUrl` and `callbackUrl` to your server's full https address, and run the server with `ALLOW_ORIGIN="capacitor://localhost,https://localhost"`.

Host the server on any Node host (Render, Railway, Fly.io, a VPS). Keep the API key on the server only, never in the app.

The AI is told it is not a doctor or therapist, to point to professionals and your hotline, and to put crisis help first. Test it in your target languages before launch.

To put it online, upload the `www/` folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages). It must be served over **https** for install and notifications to work.

**Install on a phone:** open the site, then
- iPhone: Share → *Add to Home Screen*
- Android: Chrome menu → *Install app*

> On the web, reminders play their tune while Rise is open (and show a notification if allowed). Browsers can't reliably play custom sounds when the app is closed. Use the native build for that.

## 2. Build the iOS and Android apps

**Voice in the native apps:** iPhone voices work as-is. Android's in-app browser has no built-in speech, so add `@capacitor-community/text-to-speech` and `@capacitor-community/speech-recognition` before release. For studio-quality voices in every accent, connect a neural voice service (Azure Neural TTS, Google Cloud TTS or ElevenLabs) through `server/server.js`.


Requirements: Node 20+, Xcode (Mac, for iOS), Android Studio (for Android).

```bash
npm install
npm run add:android     # creates android/ and copies the tunes into res/raw
npm run add:ios         # creates ios/ and copies the tunes into the app bundle
npm run sync
npm run android         # opens Android Studio → Run
npm run ios             # opens Xcode → Run
```

In the native apps, reminders are scheduled by the phone's OS, so they ring **with the chosen classical tune even when the app is closed**. On Android each tune gets its own notification channel. On iOS, also add the `.wav` files to the App target in Xcode (drag them into the project, tick "Copy items if needed") if they don't appear under *Copy Bundle Resources*.

Before publishing, change `appId` in `capacitor.config.json` to your own (e.g. `com.yourname.rise`), and replace `https://your-domain.com` in `index.html` (the `APP_URL` line) if you host it somewhere the app can't detect.

## Accounts (Sign in tab)

Until you connect Supabase, the app runs in **demo mode**: sign-up works, but accounts are saved on that device only. To turn on real accounts (free tier available):

1. Create a project at [supabase.com](https://supabase.com).
2. **SQL Editor → New query**, paste `supabase/schema.sql`, click **Run**. This creates one private row per user and the *Delete my account* function.
3. **Authentication → URL Configuration:** set *Site URL* to `https://arkinfotech24.github.io/Rise-App/` and add it under *Redirect URLs*.
4. **Project Settings → API:** copy the *Project URL* and the *anon / publishable* key into `RISE_CONFIG.accounts` at the top of `www/index.html`. The anon key is meant to be public; **never** paste the `service_role` secret key.
5. Optional: **Authentication → Providers** to turn on Google and Apple. (The App Store requires Sign in with Apple if you offer Google.) Set `google:false` or `apple:false` in `RISE_CONFIG.accounts` to hide a button.
6. Edit `www/privacy.html` with your organisation's name and contact email, then push to `master`.

## Languages

Menus and buttons are built in (offline) for 34 languages: Spanish, French, Portuguese, German, Italian, Dutch, Polish, Greek, Russian, Ukrainian, Turkish, Hebrew, Arabic, Persian, Urdu, Hindi, Bengali, Punjabi, Tamil, Chinese (Simplified and Traditional), Japanese, Korean, Vietnamese, Thai, Indonesian, Malay, Filipino, Swahili, Amharic, Yoruba, Igbo, Hausa and Zulu. Have a native speaker check each one before launch. Every other word (and every language) is translated by the best engine available, and cached on the device:

1. **Chrome on a computer** (version 138+): free on-device translation, no setup.
2. **iOS and Android app**: free on-device translation through Google ML Kit (`@capacitor-mlkit/translation`, already in `package.json`). The phone downloads a ~30 MB language model once.
3. **Any device**: set `translateUrl` in `window.RISE_CONFIG` (top of `index.html`) to a [LibreTranslate](https://libretranslate.com)-compatible server, self-hosted or paid.

Verses are machine-translated and labelled so. For the best experience, add official translations of the passages in `scripture.js` per language, or let users add their own under *Me → Your own passages*.

## 3. Ideas for growth

- **Accountability buddies:** pair two users to see each other's streaks (needs a backend such as Supabase or Firebase).
- **Translations:** all text lives in the `CHALLENGES`, `QUOTES` and `DAILY_ACTIONS` arrays, easy to translate.
- **More helplines:** add countries, regions and crisis lines in `www/emergency.js`.
- **Community stories:** anonymous "day 30" posts with moderation.

## Before publishing

- Have each faith's passages reviewed by someone from that community, and add more passages per topic.
- The Bible (WEB), Qur'an (Pickthall 1930) and Tanakh (JPS 1917) texts are public domain in the US. Gita, Dhammapada, Guru Granth Sahib and Tao Te Ching lines are short plain-language renderings with references.

## Important

Rise is a self-help tool, not medical treatment. The app says so and points people to professional and crisis help. Keep that in any version you publish. App stores require it for health-related apps, and it keeps users safe. Before launch, verify helpline numbers for each country you target.

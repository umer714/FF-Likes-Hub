# Mindora — Learn Smarter. Go Further.

Mindora is an AI-powered study and notes platform in development. The responsive landing page, text-based AI study workspace, and PDF study workflow have been added. Live functionality still depends on deployment and server-side API configuration.

## Current capabilities
- [x] Mindora landing page
- [x] Lightweight backend health endpoint
- [x] Shared API response helpers
- [x] AI study endpoint for summaries, simple explanations, quizzes, and flashcards
- [x] Status endpoint reports whether the AI key is configured
- [ ] Connect and verify a real provider key in the deployment environment
- [x] Connect the homepage study form to the study endpoint
- [x] PDF text extraction and document study (text-based PDFs up to 1.5 MB; scanned/image-only PDFs are not supported yet)
- [x] Browser-local saved notes and study progress tracker
- [x] Daily and longest study streak tracking
- [x] Export/import backup for saved notes, daily goal, and study history (JSON)
- [x] AI-generated personalized study planner
- [x] Installable PWA manifest and Mindora app icons
- [x] Service worker shell caching for basic offline page access
- [x] Study streaks and JSON export/restore for local data
- [ ] Accounts and cloud-synced persistence
- [ ] Free/premium limits and billing

## AI endpoint

Endpoint: `POST /api/study`

JSON body example:

```json
{
  "task": "summarize",
  "text": "Paste your study notes here."
}
```

Supported `task` values: `summarize`, `explain`, `quiz`, `flashcards`.

The endpoint accepts up to 12,000 characters of text. It requires the server-side `OPENAI_API_KEY` environment variable. Optionally set `OPENAI_MODEL` to select an available model; the default is `gpt-4.1-mini`. Never put provider keys in frontend code or commit them to GitHub.

### PDF study endpoint\n\nEndpoint: `POST /api/pdf-study`\n\nJSON body fields: `filename` (must end in `.pdf`) and `base64` (the PDF file encoded as base64). The endpoint validates the PDF signature, limits uploads to 1.5 MB, extracts selectable text, and creates a study guide with key concepts, definitions, and revision questions. Extracted text is capped at 12,000 characters. Scanned/image-only PDFs are not supported yet. The endpoint uses the same server-side `OPENAI_API_KEY` and optional `OPENAI_MODEL` settings.\n\n
## Personalized AI study planner

Endpoint: `POST /api/study-plan`

JSON body fields: `subject` (required, up to 100 characters), `examDate` (optional YYYY-MM-DD date within the next two years), `dailyMinutes` (15–360), `level` (`beginner`, `developing`, `revision`, or `advanced`), `language` (`same`, `English`, `Urdu`, or `Roman Urdu`), `goal` (one of the planner's supported goals), and `topics` (optional, up to 2,500 characters). The endpoint validates inputs, uses the server-side `OPENAI_API_KEY`, and returns a day-by-day plan designed around the available time. Plans are AI-generated suggestions; students should compare them with their actual syllabus and teacher guidance.

## Configure in Vercel
1. Open the Mindora project in Vercel.
2. Go to Project Settings → Environment Variables.
3. Add `OPENAI_API_KEY` with your provider key as the value. Do not send the key in chat or place it in this repository.
4. Optionally add `OPENAI_MODEL`.
5. Redeploy the project, then test `/api/status` and `POST /api/study`.

AI usage may incur provider charges. Review your provider's pricing and usage limits before enabling it publicly.

## Important status
The AI backend code and homepage forms are implemented, but they are **not confirmed live or usable until a valid key is configured and the deployment is tested**. PDF extraction currently supports selectable text only; OCR, user accounts, cloud database persistence, and billing are not implemented. The AI study planner and installable PWA are available in code but still need deployment verification. Offline support caches the app shell; AI API requests still require an internet connection.

## Development notes
This repository was originally used for a Free Fire project and is being converted in stages. Some legacy files may remain until they can be safely reviewed and removed. Never commit API keys, credentials, or environment files. Validate user input and uploaded files before processing.


## API configuration and safety

- Set `OPENAI_API_KEY` only in the hosting provider's server-side environment variables. Never put it in `index.html`, browser JavaScript, or a public repository file.
- Optionally set `OPENAI_MODEL` to a model available to the configured API account; the current default is `gpt-4.1-mini`.
- The study and PDF endpoints validate request shapes and input sizes, and provider requests have a timeout.
- The current public study endpoints do not provide user accounts, cloud-synced history, or a durable cross-instance rate limiter. Local progress can be exported and restored with a Mindora JSON backup. Do not treat the app as production-ready for unrestricted public traffic until abuse controls and usage limits are implemented.
- After changing environment variables, redeploy the project and verify `/api/health`, `/api/status`, a text study request, and a selectable-text PDF.

## Deployment verification checklist

1. Open `/api/health` and confirm `success: true`.
2. Open `/api/status` and confirm `data.aiConfigured: true` after configuring the key.
3. Submit a short study note and verify the response.
4. Upload a small text-based PDF and verify the generated study guide.
5. Check hosting logs for configuration or provider errors without printing secrets.


## Mindora account authentication setup

The premium sign-in/sign-up page uses Supabase Auth email/password endpoints. Account creation and sign-in will remain in setup mode until the project is configured.

1. Create a project at https://supabase.com.
2. In the Supabase project, open **Project Settings → API** (or the API Keys section) and copy the **Project URL** and the **anon/public key**.
3. Edit `auth-config.js` on the `main` branch. Replace `YOUR_SUPABASE_PROJECT_URL` and `YOUR_SUPABASE_ANON_KEY` with those values.
4. In Supabase **Authentication → URL Configuration**, set the Site URL to `https://mindorapk.vercel.app` and allow `https://mindorapk.vercel.app/login.html` as a redirect URL.
5. In Authentication settings, choose whether new users must verify their email, then test sign-up, sign-in, and password recovery.

**Security:** Only use the browser-safe anon/public key in `auth-config.js`. Never put a Supabase `service_role` key or database secret in frontend files. Keep Row Level Security enabled for any future user data tables.

Current scope: this adds real email/password auth and password recovery once configured. Existing study history and saved notes still use this browser's local storage; they are not yet synced to accounts or protected behind a server-side account gate.

## Zero-budget operating policy

Mindora development prioritizes free tiers and static/browser-native capabilities. Do not add a paid hosting plan, paid database tier, paid domain, paid API, paid automation, or other billable service as a requirement for the application.

- Keep the public website deployable on the existing free hosting allowance.
- Keep browser-local notes, study goals, streaks, and backup/export usable without an account or external API.
- AI endpoints are optional integrations. They must show a clear unavailable/setup state when no provider key is configured; never imply that AI generation is available when it is not.
- Never place provider secrets in frontend files, commits, logs, or user-visible output.
- Before enabling any external paid API or service, verify its current pricing and obtain explicit approval. If the cost cannot be verified as zero, do not enable it.
- Supabase restoration and free-tier availability must be verified in the provider dashboard. Do not assume that a successful restore request guarantees the project is healthy or that all future usage is free.
- Do not introduce subscriptions, checkout, billing, or paid-only feature gates until the owner explicitly approves a funded plan.

The aim is to make the strongest useful learning platform possible within genuinely free infrastructure limits. A free deployment does not mean unlimited traffic, unlimited database use, or unlimited AI inference.

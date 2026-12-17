# Sattu Nithin | Software Engineer

A responsive HTML, CSS and JavaScript portfolio. Manrope, Lucide and Devicon assets are served locally. Their licenses are in assets.

## Preview

Open index.html or run `python -m http.server 8000 --bind 127.0.0.1` from this folder. Static previews use dated activity snapshots, an email draft and local chat answers.

## Deploy on Vercel

Use the repository root with the Other framework preset and no build command. Keep the api directory alongside index.html. The Node functions use the built-in fetch API.

- /api/activity reads public GitHub contributions and LeetCode submissions. The response is cached for 30 minutes. If either service fails, its card keeps the dated snapshot.
- /api/chat uses the OpenAI Responses API with GPT-4.1 mini. Set OPENAI_API_KEY as a production secret and redeploy. Use a dedicated funded project with Responses write access. Update the curated facts in api/chat.js and local answers in app.js when replacing the résumé. Each call includes the question and up to two previous AI exchanges. The browser keeps these in memory until cleared or reloaded. Requests use store=false. Local answers take over on failure. The per-instance throttle resets on cold starts and is not a spending cap. Use Vercel Firewall rate limits and OpenAI project usage alerts for public traffic.
- /api/contact sends to the fixed portfolio address through Resend. Set RESEND_API_KEY and CONTACT_FROM in the project's server environment, using a verified sender. Redeploy after changes. Never put secrets in client files. Enable rate limiting for POST /api/contact before public use. Without credentials the form offers a prefilled email draft.

## Updating the site

Update index.html for the biography, credentials and featured cards. Edit app.js for walkthroughs, the project archive and chat answers. Keep assets/Sattu_Nithin_Resume.pdf and assets/profile.png in place when replacing the résumé and portrait. Change the PDF version in both links to refresh browser caches.

The NiDee image is a storefront screenshot. The résumé analyzer is an illustrative sample. Its walkthrough does not process uploaded files.

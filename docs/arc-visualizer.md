# Arc Visualizer

Concept previews for vehicle wraps, storefront signs, and window graphics. The page is `/visualize/`. Leads are the Netlify Form `visualizer-lead`, read in the Netlify Forms dashboard.

The logo file is pasted by `visualize/js/composite.js` (the same module on the page and in the function), using the sign mockup's quad math in `tools/sign-mockup/js/geometry.js`. The page fits that logo to the vehicle panel `netlify/lib/visualizer/panel.mjs` finds, then the visitor can drag and resize it. The image model is not given the logo to redraw, and it is not asked to leave a blank box. A year, make, and model are named in the prompt with the body style from `netlify/lib/visualizer/body.mjs` (a Camry is a sedan, not a cargo van). Concept 1 is generated first; concepts 2 and 3 edit that image so the vehicle stays the same. Share stores a copy with the logo and an Arc footer. Proof PDF is built in the browser by `visualize/js/proof.js`. Photos are opened with `tools/sign-mockup/js/images.js`, including iPhone HEIC. Prices stay on the sign mockup rule: the label is **Custom quote** until `ARC_VISUALIZER_ESTIMATES=1` and a rate exists in `netlify/lib/visualizer/pricing.mjs`. That rate table is empty. Do not type a dollar amount into it without Jesus's rates.

## What is stored

Images, sessions, renders, leads, and usage counters all live in the Netlify Blobs store `arc-visualizer`, separate from sign-mockup proofs.

- Images: `v1/<deploy context>/files/<id>`
- Records: `v1/<deploy context>/records/<kind>/<id>.json`

Netlify Database is not used. This account returns "database feature not available" and that failed the deploy, so records follow the same Blobs pattern as the sign-mockup approval links.

## Environment variables

Set these in Netlify (Site configuration → Environment variables). Do not commit values.

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | No | [Resend](https://resend.com) API key. When set, Arc gets an email after a visitor finishes a 3-concept preview. Lead follow-ups use Netlify Forms, not Resend. |
| `VISUALIZER_EMAIL_FROM` | No | From address Resend accepts, for example `Arc Signage Co <arc@arcsignco.com>`. Required with `RESEND_API_KEY` for concept notifications. |
| `VISUALIZER_LEAD_TO` | No | Concept-notification inbox. Defaults to `arc@arcsignco.com`. |
| `VISUALIZER_RENDER_TO` | No | Same as `VISUALIZER_LEAD_TO` when unset. |
| `VISUALIZER_IP_SALT` | No | Salt for the daily IP hash. Defaults to a fixed string. |
| `XAI_API_KEY` | No, for Grok images | xAI API key. When set, image generation uses Grok Imagine first. |
| `XAI_BASE_URL` | No | Defaults to `https://api.x.ai/v1`. |
| `ARC_XAI_IMAGE_MODEL` | No | Defaults to `grok-imagine-image-2.0`, the current Imagine image model in the xAI docs. |
| `ARC_XAI_IMAGE_RESOLUTION` | No | `1k` (default) or `2k`. |
| `ARC_XAI_VISION_MODEL` | No | Vision model for a photo of the visitor's vehicle. Defaults to `grok-4.7`. |
| `ARC_OPENAI_VISION_MODEL` | No | OpenAI vision fallback for that photo. Defaults to `gpt-4o-mini`. |
| `GEMINI_API_KEY` | No | Fallback image model, and the website-scan text model. On Netlify, leave this unset and enable AI Gateway instead. The gateway injects `GEMINI_API_KEY` and `GOOGLE_GEMINI_BASE_URL`. Image model: `gemini-2.5-flash-image`. Text scan: `gemini-2.5-flash`. |
| `GOOGLE_GEMINI_BASE_URL` | Automatic with AI Gateway | Do not set this yourself if you want gateway routing. |
| `OPENAI_API_KEY` | No | Chat extraction, and image generation only when the base URL is OpenAI's own (the gateway does not serve image models). A gateway placeholder key is ignored for images. |
| `OPENAI_BASE_URL` | Automatic with AI Gateway | Direct OpenAI image calls are skipped when this host is Netlify. |
| `ARC_IMAGE_PROVIDER` | No | `auto` (default), `xai`, `gemini`, `openai`, or `stub`. `auto` tries xAI, then Gemini, then direct OpenAI images. A failed call falls through to the next one. If every provider fails, the page says the preview didn't finish. It does not draw a placeholder. |
| `ARC_GEMINI_IMAGE_MODEL` | No | Defaults to `gemini-2.5-flash-image`. |
| `ARC_GEMINI_TEXT_MODEL` | No | Defaults to `gemini-2.5-flash`. |
| `ARC_OPENAI_IMAGE_MODEL` | No | Defaults to `gpt-image-1`. |
| `ARC_VISUALIZER_ESTIMATES` | No | Set to `1` to allow a ballpark. With the empty rate table the page still says Custom quote. |
| `TURNSTILE_SITE_KEY` | No | Cloudflare Turnstile site key. Shown on generate and on the lead form when set. |
| `TURNSTILE_SECRET_KEY` | No | Verified on generate and on the lead form. Other limits still apply when this is unset. |

Missing image keys do not draw a placeholder. The page says the preview didn't finish and the visitor can email arc@arcsignco.com. A concept that does finish still pastes the uploaded logo.

## Leads

The send button posts the Netlify Form `visualizer-lead`. The static form is in `visualize/index.html` (`data-netlify="true"`, honeypot `bot-field`) so the build can detect it. Fields include name, email, phone, notes, and image-links (plus hidden summary fields). Image files stay in the Blobs store. The form only carries their public `/api/visualize/asset/…` URLs.

There is no password-protected leads page. Open submissions under Forms in the Netlify dashboard.

One dashboard step: Forms → notifications → email to arc@arcsignco.com. The form includes a hidden `subject` field, `Arc Visualizer lead: <name>`.

## Grok Imagine

Image calls go to `https://api.x.ai/v1` with model `grok-imagine-image-2.0` ([xAI image generation](https://docs.x.ai/developers/model-capabilities/images/generation), [image editing](https://docs.x.ai/developers/model-capabilities/images/editing)).

- A template photograph, an uploaded photo, a storefront photo, concept 1 (for layout variants 2–3), or a previous preview: `POST /v1/images/edits`. The picture is a base64 data URI (`image.url` plus `type: "image_url"`). An optional inspiration image is a second source. The API accepts up to five source images. The logo file is not one of them.
- Text-only `POST /v1/images/generations` is used only when no photograph is available.
- The OpenAI SDK's multipart `images.edit()` is not the xAI edit call. xAI wants JSON.
- Output is requested as `b64_json` because returned URLs are temporary. Resolution is `1k` unless `ARC_XAI_IMAGE_RESOLUTION=2k`. Text-only generations use aspect `3:2`. Edits leave aspect ratio unset so the uploaded photo's aspect is kept.
- The real logo is pasted afterward by `visualize/js/composite.js`, on the panel detected in the picture. The prompt tells the model not to draw a logo, a blank box, or any words the visitor did not type.
- A photo upload is identified with Gemini when that key is set, otherwise xAI `grok-4.7` (or `ARC_XAI_VISION_MODEL`), otherwise OpenAI vision. The year, make, model, and body are saved on the session and used in the wrap prompt.

## Limits

Per session: 3 concepts each time (a second set is allowed once; concepts 2 and 3 edit concept 1), 4 bare-vehicle shots, and 3 written revisions that change only the concept they were asked to change. The three concepts run in a background function (or inline in tests), one after another, and the page polls `GET /api/visualize/job/:id` until each one is stored. That function waits for the concept email (up to 20 seconds) before it returns. `emailStatus` on the job may be `sent`, `failed`, `saved-no-email-key`, or `saved-no-from-address`. A failed image call is reported on the page; corrupt decode may fall back to a layout placeholder. Per IP per UTC day: 30 scans, 16 preview images (vehicle shots and concepts share this), 4 revisions, 5 leads, 40 uploads. A lead, a vehicle shot, or a concept set sooner than 3 seconds after the session starts is rejected. A hidden fax field is dropped. The function also has a Netlify rate limit of 40 requests a minute per IP. Share links are capped at 12 per session and return a branded image with an Arc footer. The Proof PDF button downloads a one-page concept with the render, vehicle, coverage, style, colors, arc@arcsignco.com, and (347) 450-2110.

With no uploaded photo, the model edits a licensed template photograph in `visualize/img/templates/` (cargo van, box truck, pickup, sedan, or storefront). Sources are in `visualize/img/templates/CREDITS.md`. The real logo is dragged and resized in the browser, then pasted with `composite.js` onto the panel detected in the picture (vehicle body, not background). Every concept prompt repeats the wrap coverage the visitor chose and names the correct year, make, model, and body (for example Camry as a sedan, not a van).

The page also posts problem notes to the Netlify Form `visualizer-report`. SMS consent checkboxes on `visualizer-lead` are optional and start unchecked.

## Later

Fleet sets, extra angles, a before/after GIF, a color-swatch library, a quote builder, Stripe deposits, SMS, a public share gallery, prompt ratings, white-label shops, and a homepage button pointing here. The homepage and service pages were left unchanged so this ship does not alter the live marketing site. A measured, non-AI storefront mockup remains `/tools/sign-mockup/`.

# Karibe Arawak — Static Website (Ready-to-deploy)

This ZIP contains a minimal bilingual (English/Spanish) static website for **Karibe Arawak**.


Files included:

- `index.html` — main page with language toggle and contact form
- `thanks.html` — thank-you page users are redirected to after form submit
- `script.js` — language toggle script
- `logo.svg` — simple SVG logo


## How the contact form works
The contact form uses **FormSubmit** (https://formsubmit.co). It sends form submissions to the email address you provided:

**leiahlunasotomayor@gmail.com**

**Note:** The first time a user submits a message, FormSubmit will send a confirmation email to this address asking you to click a link to verify and activate the form. After you confirm, submissions will arrive in your inbox.

If you'd rather use a different provider (Formspree, Netlify Forms, or a server), edit the `action` attribute on the `<form>` element in `index.html`.


## Deploying the site — 3 easy options

### Option A — Netlify (drag & drop)
1. Go to https://app.netlify.com/drop and sign in (or create an account).
2. Drag the unzipped folder (or the `index.html` file) onto the page to deploy.
3. Netlify will publish a site with a random subdomain. Click "Domain settings" to set a custom domain.

### Option B — Vercel (recommended for static sites)
1. Create a Vercel account at https://vercel.com.
2. Create a new project and import from GitHub (recommended) or use "New Project" → "Import Project".
3. If using a local folder, you can run `vercel` from the CLI in the folder (install the Vercel CLI) or push to a GitHub repo and connect it.

### Option C — GitHub Pages
1. Create a GitHub repository and push the site files to the `main` branch.
2. In the repository settings, go to "Pages" and select `main` branch / root as the source.
3. GitHub Pages will publish the site at `https://<your-username>.github.io/<repo>`.


## Quick test after deployment
1. Open the site in your browser.
2. Switch languages using the EN / ES buttons.
3. Fill the contact form and submit.
4. Check `leiahlunasotomayor@gmail.com` for a FormSubmit confirmation email and click the confirmation link.
5. After confirming, future form submissions will be forwarded directly to that email.


## To edit text or change the destination email
- Edit `index.html` with a text editor (VS Code is great).
- Change the `action` attribute on the `<form>` to a different provider or email.


If you want, I can:
- Hook this to a custom domain (set DNS, deploy, and configure SSL).
- Replace FormSubmit with Formspree and preconfigure the endpoint (requires creating form ID at Formspree).
- Add a privacy / cookie notice or reCAPTCHA for increased spam protection.


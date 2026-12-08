# YAROK14 website deployment

## Package layout
- `website/` — upload the contents of this folder to the public website document root.
- `google-apps-script-backend/` — deploy separately in Google Apps Script. Do **not** upload this folder to the public web root.

## Activate the enquiry form
1. Open https://script.google.com/ while signed into the Google account that should send enquiries.
2. Create a new Apps Script project.
3. Replace the starter code with `google-apps-script-backend/Code.gs`.
4. In Project Settings, enable `appsscript.json` manifest editing if needed and use the included manifest settings.
5. Deploy → New deployment → select **Web app**.
6. Execute as: **Me**. Who has access: **Anyone** (or the broadest access setting appropriate to your deployment policy).
7. Authorise the requested Gmail permission.
8. Copy the deployed Web app URL ending in `/exec`.
9. Open `website/assets/config.js` and replace the placeholder with that URL:
   `appsScriptUrl: "https://script.google.com/macros/s/....../exec"`
10. Upload the contents of `website/` to your hosting provider.
11. Test the contact form using an address you control. Confirm delivery to the private recipient and CC inbox.

## Email routing
- Private primary recipient (kept in Apps Script only): `bibinnbiji924@gmail.com`
- CC: `info@yarok14.com`
- Public contact address displayed on the site: `info@yarok14.com`

The website source does not contain the private Gmail recipient. The Apps Script endpoint must be configured and deployed before the form can send enquiries. Apps Script quotas and access behaviour are governed by Google's current terms and account limits.

## Important
- Do not publish `Code.gs` or this backend folder in the website's public directory.
- The contact page has a graceful fallback message until the endpoint is configured.
- Make a real test submission after deployment. A successful browser submission is not proof of inbox delivery.
- Portfolio entries and capability descriptions are deliberately framed as development directions or scoped capabilities, not unsupported claims of completed, production-qualified or silicon-validated products.

## Brand assets
The official YAROK14 Advanced Engineering Solutions logo supplied for this site is stored at `assets/yarok14-brand-logo.png` and used in the navigation and footer.

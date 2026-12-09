# YAROK14 TECH — Resend email OTP deployment guide

This guide deploys the updated `contact.html` and `Code.gs` using GitHub Pages, Google Apps Script and Resend.

## A. Configure Resend first

1. Sign in at https://resend.com/.
2. Add and verify the sending domain `yarok14.com`.
3. Add the SPF, DKIM and any other DNS records Resend displays at the DNS provider for `yarok14.com`.
4. Wait until Resend marks the domain as verified.
5. The backend sender is `YAROK14 TECH <info@yarok14.com>`. This sender must be on a verified domain.
6. Create a Resend API key with permission to send email.

**Never put the Resend API key in `contact.html`, GitHub, or any public file.**

## B. Update Google Apps Script backend

The current contact page posts to this existing Apps Script deployment URL:

`https://script.google.com/macros/s/AKfycbzBfLO4tQZYZ0XnsYJRS2PaxS9UH1kqHggIRnlZzl4pePDqOg5etjYf5LnY9oDcwRAB0Q/exec`

1. Open the Google Apps Script project that owns that deployment.
2. Replace the contents of `Code.gs` with the supplied updated `Code.gs`.
3. Open **Project Settings → Script properties**.
4. Add a property:
   - Property: `RESEND_API_KEY`
   - Value: your private Resend API key
5. Save the project.
6. In the Apps Script editor, select `setupY14Otp` and click **Run** once. Approve the requested permissions. This creates the private HMAC pepper in Script Properties.
7. Optional: select `sendY14TestEmail` and run it. Confirm the test arrives at `info@yarok14.com`.
8. Open **Deploy → Manage deployments**.
9. Edit the existing Web App deployment, select **New version**, then **Deploy**.
10. Keep **Execute as: Me** and **Who has access: Anyone**. The existing `/exec` URL should remain unchanged when editing the existing deployment.

If you create a new deployment instead, copy its new `/exec` URL into the `action` attribute in `contact.html`.

## C. Update GitHub Pages website

1. Replace the repository's root `contact.html` with the supplied updated `contact.html`.
2. Keep the existing `assets/config.js`, `assets/app.js`, CSS, logo and other site files.
3. Commit the update to the branch published by GitHub Pages (usually `main`).
4. Wait for the GitHub Pages deployment to finish.

The updated page retains the original site layout and form fields, and adds email-code sending and verification before enabling the Submit button.

## D. Test the complete flow

Use an inbox you control:

1. Open `https://yarok14.com/contact.html`.
2. Enter your own email address and click **Send verification code**.
3. Check your inbox and spam folder for the Resend email.
4. Enter the six-digit code and click **Verify email**.
5. Complete the enquiry and click **Submit enquiry**.
6. Confirm the enquiry arrives at:
   - `info@yarok14.com`
   - `bibinnbiji924@gmail.com` (CC)
7. Reply to the enquiry and confirm the visitor's email is used as Reply-To.
8. Test a wrong code, expired code, repeated code, and an attempt to submit without verification.

## OTP behaviour

- Six-digit code.
- Code expiry: five minutes.
- Resend cooldown: one minute per email address.
- Maximum five incorrect attempts per code.
- OTP is stored as an HMAC digest, not as plaintext.
- Successful verification creates a short-lived, single-use token bound to the email address.
- Verification token expiry: ten minutes.
- Email address becomes read-only after successful verification.
- The server checks verification; hiding or disabling the browser button is not the security control.

## Important operational notes

- This confirms control of the mailbox at the time of verification. It does not establish a person's legal identity.
- Apps Script CacheService is temporary storage and can evict entries; a visitor may occasionally need a new code.
- The cooldown is per email address. For a high-volume public form, add CAPTCHA/Cloudflare Turnstile and stronger IP-based rate limiting.
- Resend may reject messages until the sending domain and sender identity are verified.
- If delivery fails, check Apps Script **Executions** and Resend **Logs**. Never share the API key in chat or commit it to GitHub.
- The new code has not been deployed or live-tested from this package. Test the whole flow before announcing the feature.

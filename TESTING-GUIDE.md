# Testing guide

## Test 1 - Script email permission

1. Open the Apps Script editor.
2. Select `sendTestEmail`.
3. Click Run and authorize.
4. Confirm the test message arrives at:
   - `info@yarok14.com`
   - `bibinnbiji924@gmail.com` (CC)

## Test 2 - Live form

After deployment and after placing the real `/exec` URL in `contact.html`:

1. Open https://yarok14.com/contact.html.
2. Submit a test using an email address you control.
3. Confirm the Apps Script confirmation page appears.
4. Check the primary inbox and CC inbox.
5. Open the received message and use Reply. It should address the visitor's
   submitted email because the backend sets Reply-To.

## Test 3 - Required fields

Try a submission without a name, email, or message. The backend should show
a missing-information response and should not send an email.

## Test 4 - Spam honeypot

The hidden `_honey` field should remain empty for ordinary visitors. If it is
filled, the backend returns a generic confirmation without sending email.

## Record the outcome

- [ ] Script test email received at primary recipient
- [ ] Script test email copied to CC recipient
- [ ] Live form confirmation page displayed
- [ ] Live form email received at primary recipient
- [ ] Live form email copied to CC recipient
- [ ] Reply-To points to the visitor's submitted address

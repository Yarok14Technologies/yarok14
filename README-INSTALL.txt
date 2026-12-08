YAROK14 contact form — GitHub Pages (two-recipient setup)
===========================================================

This version uses FormSubmit rather than Web3Forms because FormSubmit
documents a free _cc field.

Delivery configuration:
  To: info@yarok14.com
  CC: bibinnbiji924@gmail.com
  Reply-To: the customer's email address

Install:
1. Replace the existing contact.html in the root of your GitHub Pages
   repository with this file.
2. Commit the change.
3. On the FIRST test submission, FormSubmit sends an activation/confirmation
   email to info@yarok14.com. Open that email and activate the form.
   Check Spam/Junk if it is not in the inbox.
4. After activation, submit a second test enquiry using a real test email
   address and verify delivery to BOTH inboxes.
5. Reply to the test message and verify the reply goes to the test customer's
   email address.

No PHP is used. Do not upload the old contact-submit.php expecting GitHub
Pages to execute it. Keep the existing assets/ folder and all other site files.

Important:
- The form service processes submitted contact details. Do not collect highly
  sensitive data through this form.
- FormSubmit's free service is third-party infrastructure; delivery is not
  confirmed until the activation and live test succeed.
- The _cc option is documented by FormSubmit. If its service terms or limits
  change, check https://formsubmit.co/documentation.

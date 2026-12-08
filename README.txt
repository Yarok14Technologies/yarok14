YAROK14 CONTACT FORM - INSTALLATION

Files
- contact.html: replace your current contact.html with this updated file.
- contact-submit.php: upload this file to the same folder as contact.html.

How it works
- The form submits directly to contact-submit.php using POST.
- PHP uses the server's built-in mail() function to send enquiries to info@yarok14.com.
- No FormSubmit, Formspree, Google Apps Script, PHPMailer, or SMTP credentials are used.

Important hosting requirement
Your web host must support PHP and have PHP mail() enabled. Uploading these files to GitHub Pages or another static-only host will not execute PHP. A successful mail() return means the server accepted the message for processing; it does not guarantee inbox delivery.

Sender address
The backend uses no-reply@yarok14.com as the From address. Configure this address/mailbox or an accepted sender identity in your hosting control panel if your host requires it.

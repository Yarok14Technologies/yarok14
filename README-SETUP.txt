YAROK14 TECH - GOOGLE APPS SCRIPT CONTACT BACKEND
=================================================

PURPOSE
-------
Receives contact form submissions from the YAROK14 website and emails:
  To:  info@yarok14.com
  CC:  bibinnbiji924@gmail.com
  Reply-To: the customer's submitted email address

FILES
-----
Code.gs                         Main Apps Script source
configuration/email-config.txt  Recipient configuration reference
documentation/                  Deployment, email flow and troubleshooting
tests/TESTING-GUIDE.md           Test checklist

IMPORTANT
---------
This folder is the source/documentation backup. It is NOT itself a running
server and should not be uploaded as a PHP backend to GitHub Pages.
Google Apps Script runs the Code.gs file after you create and deploy a
Google Apps Script project.

SETUP
-----
1. Sign in to the Google account that will own the backend.
2. Open https://script.google.com/
3. Create a New project. Name it:
       YAROK14 TECH - Contact Form Backend
4. Open the default Code.gs file, replace its contents with this folder's
   Code.gs, and save.
5. In the function selector, choose sendTestEmail and click Run.
6. Review the requested permissions and authorize the script.
7. Confirm the test email arrives at the configured recipient addresses.
8. Click Deploy > New deployment.
9. Select deployment type: Web app.
10. Set "Execute as" to Me.
11. Set "Who has access" to Anyone.
12. Deploy and copy the Web app URL ending in /exec.
13. In the website's contact.html, set the form action to that exact URL:
       <form action="PASTE_YOUR_DEPLOYED_EXEC_URL_HERE" method="post">
14. Publish the updated contact.html to GitHub Pages.
15. Submit a real test enquiry through https://yarok14.com/contact.html.

DEPLOYMENT NOTES
----------------
- Do not use the Apps Script editor URL. The website form needs the deployed
  Web App URL ending in /exec.
- If you edit Code.gs after deployment, create a new version and update the
  deployment so the live /exec deployment uses the latest code.
- Google account email sending quotas and account policies apply.
- The response after submission is a Google Apps Script confirmation page
  containing a link back to the website. It does not silently redirect.
- GitHub Pages cannot execute PHP. Do not point the form to contact-submit.php.
- Keep the actual deployed /exec URL in your private project notes if desired.
  It is not a password, but avoid publishing internal project notes unnecessarily.

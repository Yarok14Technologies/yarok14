# Deployment guide

## Create the Apps Script project

1. Visit [Google Apps Script](https://script.google.com/).
2. Create a new project named `YAROK14 TECH - Contact Form Backend`.
3. Replace the default `Code.gs` contents with the supplied `Code.gs`.
4. Save the project.

## Authorize and test

1. Select `sendTestEmail` in the function dropdown.
2. Click **Run**.
3. Review and approve the Google authorization prompt.
4. Check both configured recipient inboxes, including spam/junk.

The test function tests email sending only. It does not test the public form.

## Deploy as a Web App

1. Click **Deploy > New deployment**.
2. Select **Web app** as the deployment type.
3. Set **Execute as** to **Me**.
4. Set **Who has access** to **Anyone**.
5. Click **Deploy** and complete any authorization prompts.
6. Copy the deployed Web App URL ending in `/exec`.

If the `Anyone` option is unavailable because of Google Workspace administrator
policy, use an account/policy that permits the intended public form access.
Do not make the website form public until the deployment access setting is
appropriate.

## Connect the website

In the website's `contact.html`, locate the opening `<form>` element. Set:

```html
<form action="YOUR_REAL_DEPLOYED_WEB_APP_URL/exec" method="post">
```

Replace the example with the exact URL copied from the deployment screen.
Keep the existing form field names aligned with the backend:
`name`, `email`, `organisation`, `phone`, `interest`, `message`, and `_honey`.

Publish the updated page to GitHub Pages and submit a test enquiry.

## Updating the backend

After editing `Code.gs`, use **Deploy > Manage deployments**, edit the Web App
deployment, select **New version**, and deploy. The `/exec` URL generally
remains the same when updating that deployment.

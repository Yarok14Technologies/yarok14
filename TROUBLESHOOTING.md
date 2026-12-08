# Troubleshooting

## The form opens an error page

- Confirm the form action is the deployed Web App URL ending in `/exec`.
- Do not use the Apps Script editor URL or a `/dev` test URL.
- Confirm the deployment is configured as a Web App and access is set to
  `Anyone`, if permitted by the account policy.
- Confirm the form uses `method="post"`.

## No email arrives

- Run `sendTestEmail()` from the Apps Script editor and check both inboxes.
- Check Spam/Junk and any mail gateway quarantine.
- Confirm `info@yarok14.com` can receive external email.
- Check the Apps Script Executions page for failed runs.
- Check Google account / Workspace restrictions and MailApp quotas.

## The form says required information is missing

The backend requires these form field names:
- `name`
- `email`
- `message`

Optional fields:
- `organisation`
- `phone`
- `interest`
- `_honey` (hidden honeypot; should be empty)

The field `email` must contain a valid email address.

## I edited Code.gs but the live site still uses old behaviour

Update the existing Web App deployment with a new version:
Deploy > Manage deployments > Edit > New version > Deploy.

## PHP returns 405 or does not run

GitHub Pages is static hosting and does not execute PHP. Use the Google Apps
Script Web App endpoint as the form action instead.

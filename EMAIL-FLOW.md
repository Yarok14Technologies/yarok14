# Email flow

```text
Website visitor
      |
      v
https://yarok14.com/contact.html
      |
      | HTML form POST
      v
Google Apps Script Web App (/exec)
      |
      | Validate required fields and email format
      v
Google MailApp
      |
      +---- To: info@yarok14.com
      |
      +---- CC: bibinnbiji924@gmail.com
      |
      +---- Reply-To: visitor's submitted email
```

The Apps Script confirmation page provides a link back to the website. A
successful response means the script completed its `MailApp.sendEmail` call;
it does not guarantee that the recipient's mail provider placed the message
in the inbox. Check spam, mail routing, and recipient mailbox availability.

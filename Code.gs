
const CONFIG = {
  TO_EMAIL: "info@yarok14.com",
  CC_EMAIL: "bibinnbiji924@gmail.com",
  SUBJECT_PREFIX: "YAROK14 Website Enquiry"
};

function doPost(e) {
  try {
    const data = e.parameter || {};

    // Basic spam protection
    if (data._honey) {
      return showResult("Thank you. Your submission has been received.");
    }

    const name = clean(data.name);
    const email = clean(data.email);
    const organisation = clean(data.organisation);
    const phone = clean(data.phone);
    const interest = clean(data.interest);
    const message = clean(data.message);

    if (!name || !email || !message) {
      return showResult("Please provide your name, email address and message.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return showResult("Please enter a valid email address.");
    }

    const subject = CONFIG.SUBJECT_PREFIX + ": " + name;

    const body = [
      "New enquiry received through yarok14.com",
      "",
      "Name: " + name,
      "Email: " + email,
      "Organisation: " + organisation,
      "Phone: " + phone,
      "Area of interest: " + interest,
      "",
      "Message:",
      message
    ].join("\n");

    MailApp.sendEmail({
      to: CONFIG.TO_EMAIL,
      cc: CONFIG.CC_EMAIL,
      replyTo: email,
      subject: subject,
      body: body,
      name: "YAROK14 Website"
    });

    return showResult("Thank you! Your enquiry has been submitted successfully.");

  } catch (error) {
    console.error(error);
    return showResult("We could not process your enquiry. Please try again later.");
  }
}

function clean(value) {
  return String(value || "").trim().slice(0, 5000);
}

function showResult(message) {
  return HtmlService.createHtmlOutput(
    "<!doctype html><html><head><meta name='viewport' content='width=device-width,initial-scale=1'>" +
    "<title>YAROK14 Contact Form</title></head>" +
    "<body style='font-family:Arial,sans-serif;max-width:600px;margin:70px auto;padding:24px;text-align:center'>" +
    "<h2>YAROK14 TECH</h2><p>" + escapeHtml(message) + "</p>" +
    "<p><a href='https://yarok14.com/contact.html'>Return to YAROK14</a></p>" +
    "</body></html>"
  );
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, function (c) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c];
  });
}

<?php
declare(strict_types=1);

// YAROK14 contact form backend. Requires a PHP-enabled web host with mail() enabled.
const RECIPIENT_EMAIL = 'info@yarok14.com';
const PERSONAL_EMAIL = 'bibinnbiji924@gmail.com';
const SENDER_EMAIL = 'no-reply@yarok14.com';

function redirect_with_status(string $status): never {
    header('Location: contact.html?status=' . rawurlencode($status), true, 303);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    exit('Method not allowed.');
}

// Honeypot: humans should leave this hidden field empty.
if (!empty($_POST['website'])) {
    redirect_with_status('success');
}

function field(string $key, int $maxLength): string {
    $value = $_POST[$key] ?? '';
    if (!is_string($value)) return '';
    $value = trim(str_replace("\0", '', $value));
    return function_exists('mb_substr')
        ? mb_substr($value, 0, $maxLength, 'UTF-8')
        : substr($value, 0, $maxLength);
}

$name = field('name', 100);
$email = field('email', 254);
$organisation = field('organisation', 150);
$phone = field('phone', 40);
$interest = field('interest', 160);
$message = field('message', 5000);

if ($name === '' || $interest === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    redirect_with_status('error');
}

// Prevent header injection and keep the message body plain text.
foreach ([$name, $email, $organisation, $phone, $interest] as $value) {
    if (preg_match('/[\\r\\n]/', $value)) {
        redirect_with_status('error');
    }
}

$subject = 'New website enquiry - YAROK14';
$body = "A new enquiry was submitted through yarok14.com.\n\n"
      . "Name: {$name}\n"
      . "Email: {$email}\n"
      . "Organisation: " . ($organisation !== '' ? $organisation : 'Not provided') . "\n"
      . "Phone: " . ($phone !== '' ? $phone : 'Not provided') . "\n"
      . "Area of interest: {$interest}\n\n"
      . "Message:\n{$message}\n";

$headers = [
    'From: YAROK14 Website <' . SENDER_EMAIL . '>',
    'Reply-To: ' . $email,
    'Cc: ' . PERSONAL_EMAIL,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . phpversion(),
];

$sent = mail(RECIPIENT_EMAIL, $subject, $body, implode("\r\n", $headers));
redirect_with_status($sent ? 'success' : 'error');

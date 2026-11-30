<?php

use PHPMailer\PHPMailer\Exception as MailException;
use PHPMailer\PHPMailer\PHPMailer;
use Dotenv\Dotenv;

function respond($status, $payload)
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($payload);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['message' => 'Only POST requests are accepted.']);
}

$mailRoot = dirname(__DIR__);
$autoloadPath = $mailRoot . '/vendor/autoload.php';
if (!is_file($autoloadPath)) {
    error_log('Composer dependencies are missing; run composer install in the mail directory.');
    respond(503, ['message' => 'Email service is not ready yet. Please try again later.']);
}
require $autoloadPath;

if (isset($_SERVER['CONTENT_LENGTH']) && (int) $_SERVER['CONTENT_LENGTH'] > 65536) {
    respond(413, ['message' => 'The submitted form is too large.']);
}

Dotenv::createImmutable($mailRoot)->safeLoad();

$rawBody = file_get_contents('php://input');
$payload = json_decode($rawBody, true);
if (!is_array($payload)) {
    respond(400, ['message' => 'The form data could not be read.']);
}

$formType = isset($payload['formType']) && is_string($payload['formType'])
    ? $payload['formType']
    : '';

$formFields = [
    'contact' => [
        'name' => 'Name',
        'email' => 'Email',
        'phone' => 'Phone',
        'enquiry' => 'Enquiry',
    ],
    'quote' => [
        'fullName' => 'Name',
        'company' => 'Company / Institution',
        'email' => 'Email',
        'phone' => 'Phone',
        'country' => 'Country',
        'city' => 'City',
        'interest' => 'Category',
        'productName' => 'Product / Instrument',
        'productCode' => 'Product Code / Model',
        'quantity' => 'Quantity',
        'requiredBy' => 'Required By',
        'requirements' => 'Additional Requirements',
    ],
];

if (!isset($formFields[$formType])) {
    respond(400, ['message' => 'Invalid form type.']);
}

$fields = [];
foreach ($formFields[$formType] as $key => $label) {
    $value = isset($payload[$key]) && is_string($payload[$key])
        ? trim($payload[$key])
        : '';
    $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', '', $value);

    if (strlen($value) > 5000) {
        respond(400, ['message' => 'One or more form fields are too long.']);
    }

    $fields[$key] = [
        'label' => $label,
        'value' => $value,
    ];
}

$requiredFields = $formType === 'contact'
    ? ['name', 'email', 'phone', 'enquiry']
    : ['fullName', 'email', 'phone', 'interest'];

foreach ($requiredFields as $key) {
    if ($fields[$key]['value'] === '') {
        respond(400, ['message' => 'Please complete all required fields.']);
    }
}

if (!filter_var($fields['email']['value'], FILTER_VALIDATE_EMAIL)) {
    respond(400, ['message' => 'Please provide a valid email address.']);
}

$smtpHost = trim($_ENV['SMTP_HOST'] ?? '');
$smtpUsername = trim($_ENV['SMTP_USERNAME'] ?? '');
$smtpPassword = $_ENV['SMTP_PASSWORD'] ?? '';
$fromAddress = trim($_ENV['MAIL_FROM_ADDRESS'] ?? '');
$toAddress = trim($_ENV['MAIL_TO_ADDRESS'] ?? '');
$smtpPort = filter_var(trim($_ENV['SMTP_PORT'] ?? ''), FILTER_VALIDATE_INT, [
    'options' => ['min_range' => 1, 'max_range' => 65535],
]);
$encryption = strtolower(trim($_ENV['SMTP_ENCRYPTION'] ?? 'tls'));

$invalidSettings = [];
if ($smtpHost === '') {
    $invalidSettings[] = 'SMTP_HOST';
}
if ($smtpUsername === '') {
    $invalidSettings[] = 'SMTP_USERNAME';
} elseif ($smtpHost === 'smtp.gmail.com' && !filter_var($smtpUsername, FILTER_VALIDATE_EMAIL)) {
    $invalidSettings[] = 'SMTP_USERNAME (use the full Gmail address)';
}
if ($smtpPassword === '') {
    $invalidSettings[] = 'SMTP_PASSWORD';
}
if (!$smtpPort) {
    $invalidSettings[] = 'SMTP_PORT';
}
if (!filter_var($fromAddress, FILTER_VALIDATE_EMAIL)) {
    $invalidSettings[] = 'MAIL_FROM_ADDRESS';
}
if (!filter_var($toAddress, FILTER_VALIDATE_EMAIL)) {
    $invalidSettings[] = 'MAIL_TO_ADDRESS';
}
if (!in_array($encryption, ['tls', 'ssl'], true)) {
    $invalidSettings[] = 'SMTP_ENCRYPTION';
}

if ($invalidSettings) {
    error_log('Invalid mail settings: ' . implode(', ', $invalidSettings));
    respond(503, [
        'message' => 'Email configuration is invalid. For Gmail, SMTP_USERNAME and MAIL_FROM_ADDRESS must be the full Gmail email address. Check the named settings in the PHP server log.',
    ]);
}

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host = $smtpHost;
    $mail->SMTPAuth = true;
    $mail->Username = $smtpUsername;
    $mail->Password = $smtpPassword;
    $mail->Port = $smtpPort;
    $mail->SMTPSecure = $encryption === 'ssl'
        ? PHPMailer::ENCRYPTION_SMTPS
        : PHPMailer::ENCRYPTION_STARTTLS;
    $mail->CharSet = 'UTF-8';
    $mail->setFrom($fromAddress, $_ENV['MAIL_FROM_NAME'] ?? 'Website Enquiry');
    $mail->addAddress($toAddress);
    $mail->addReplyTo($fields['email']['value'], $formType === 'contact'
        ? $fields['name']['value']
        : $fields['fullName']['value']);
    $mail->Subject = $formType === 'contact'
        ? 'New website contact enquiry'
        : 'New website quote request';
    $mail->isHTML(false);

    $messageLines = [
        $formType === 'contact' ? 'New contact enquiry' : 'New quote request',
        '',
    ];
    foreach ($fields as $field) {
        if ($field['value'] !== '') {
            $messageLines[] = $field['label'] . ': ' . $field['value'];
        }
    }
    $mail->Body = implode("\n", $messageLines);
    $mail->send();
} catch (MailException $exception) {
    error_log('Website email delivery failed: ' . $exception->getMessage());
    respond(502, [
        'message' => 'Email delivery failed. Check the SMTP host, port, TLS mode, username, and password in mail/.env. Gmail requires an App Password.',
    ]);
}

respond(200, ['message' => 'Message sent successfully.']);

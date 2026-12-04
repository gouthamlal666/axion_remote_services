<?php
// AXION Remote Services – enquiry form handler (PHP 7.4+, standard cPanel hosting).
// TODO(client): set the recipient + a sender address on your own domain.
declare(strict_types=1);
const RECIPIENT = 'info@axionremoteservices.com';
const SENDER    = 'website@axionremoteservices.com';
const ALLOWED_ORIGINS = ['https://www.axionremoteservices.com', 'https://axionremoteservices.com'];

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
$fail = function (int $code, string $msg) { http_response_code($code); echo json_encode(['ok' => false, 'error' => $msg]); exit; };

if ($_SERVER['REQUEST_METHOD'] !== 'POST') $fail(405, 'Method not allowed');
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin && !in_array($origin, ALLOWED_ORIGINS, true)) $fail(403, 'Forbidden');

// Simple per-IP rate limit: 5 submissions / 10 minutes.
$ip = $_SERVER['REMOTE_ADDR'] ?? '0';
$rl = sys_get_temp_dir() . '/axion_rl_' . md5($ip);
$hits = array_filter(json_decode(@file_get_contents($rl) ?: '[]', true) ?: [], fn($t) => $t > time() - 600);
if (count($hits) >= 5) $fail(429, 'Too many requests. Please email us directly.');
$hits[] = time(); @file_put_contents($rl, json_encode(array_values($hits)));

$d = json_decode(file_get_contents('php://input') ?: '', true);
if (!is_array($d)) $fail(400, 'Invalid request');
if (!empty($d['website'])) { echo json_encode(['ok' => true]); exit; } // honeypot: silently accept bots

$clean = fn($k, $max = 300) => trim(mb_substr(preg_replace('/[\r\n]+/', ' ', strip_tags((string)($d[$k] ?? ''))), 0, $max));
$name = $clean('name', 100); $email = filter_var($clean('email', 150), FILTER_VALIDATE_EMAIL);
$message = trim(mb_substr(strip_tags((string)($d['message'] ?? '')), 0, 3000));
if (!$name || !$email || mb_strlen($message) < 10 || empty($d['consent'])) $fail(422, 'Please complete all required fields.');

$fields = ['Name' => $name, 'Email' => $email, 'Company' => $clean('company'), 'Phone' => $clean('phone', 40), 'Country' => $clean('country', 80),
  'Service' => $clean('service', 120), 'Form' => $clean('form_source', 80), 'Page' => $clean('page'), 'Landing page' => $clean('landing_page'),
  'Referrer' => $clean('referrer'), 'UTM source' => $clean('utm_source'), 'UTM medium' => $clean('utm_medium'), 'UTM campaign' => $clean('utm_campaign'),
  'UTM term' => $clean('utm_term'), 'GCLID' => $clean('gclid'), 'IP' => $ip, 'Received' => gmdate('Y-m-d H:i') . ' UTC'];
$body = "New website enquiry\n\n";
foreach ($fields as $k => $v) if ($v !== '') $body .= str_pad($k . ':', 15) . $v . "\n";
$body .= "\nMessage:\n" . $message . "\n";

$subject = '=?UTF-8?B?' . base64_encode("Website enquiry: {$fields['Service']} – {$name} ({$fields['Country']})") . '?=';
$headers = "From: AXION Website <" . SENDER . ">\r\nReply-To: {$name} <{$email}>\r\nContent-Type: text/plain; charset=UTF-8";
if (!@mail(RECIPIENT, $subject, $body, $headers, '-f' . SENDER)) $fail(500, 'Mail could not be sent');

// Optional: keep a CSV log outside the web root as a backup of leads.
// @file_put_contents(__DIR__ . '/../../enquiries.csv', '"' . implode('","', array_map(fn($v) => str_replace('"', '""', $v), $fields + ['Message' => $message])) . "\"\n", FILE_APPEND | LOCK_EX);

echo json_encode(['ok' => true]);

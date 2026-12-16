<?php
/**
 * Portafolio Guillermo Reyes — Controlador de Formulario de Contacto
 * Subdominio: https://portafolio.ultradesk.cl/
 *
 * - Valida Cloudflare Turnstile en servidor (siteverify).
 * - Incluye honeypot, control de tiempo mínimo de llenado y rate-limit por IP.
 * - Envía correo HTML desde no-reply@ultradesk.cl hacia guillermo.a.reyes.c@gmail.com
 *   con Reply-To directo al visitante.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store, no-cache, must-revalidate');

function jsonResponse(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function isLocalEnv(): bool
{
    return in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true)
        || in_array($_SERVER['SERVER_NAME'] ?? '', ['localhost', '127.0.0.1'], true)
        || PHP_OS_FAMILY === 'Windows';
}

function getClientIp(): string
{
    $keys = ['HTTP_CF_CONNECTING_IP', 'HTTP_X_REAL_IP', 'HTTP_X_FORWARDED_FOR', 'REMOTE_ADDR'];
    foreach ($keys as $key) {
        if (!empty($_SERVER[$key])) {
            $parts = explode(',', (string) $_SERVER[$key]);
            $ip = trim($parts[0]);
            if (filter_var($ip, FILTER_VALIDATE_IP)) {
                return $ip;
            }
        }
    }
    return '127.0.0.1';
}

function verifyTurnstile(string $secretKey, string $token, string $ip = ''): array
{
    $secretKey = trim($secretKey);
    $token = trim($token);

    if ($secretKey === '' || $secretKey === 'TU_SECRET_KEY_AQUI') {
        return ['ok' => false, 'error' => 'Configuración de seguridad incompleta en el servidor.'];
    }

    if ($token === '') {
        return ['ok' => false, 'error' => 'Completa la verificación de seguridad de Cloudflare antes de enviar.'];
    }

    $postData = [
        'secret'   => $secretKey,
        'response' => $token,
    ];
    if ($ip !== '' && filter_var($ip, FILTER_VALIDATE_IP)) {
        $postData['remoteip'] = $ip;
    }

    $rawResponse = false;
    if (function_exists('curl_init')) {
        $ch = curl_init('https://challenges.cloudflare.com/turnstile/v0/siteverify');
        curl_setopt_array($ch, [
            CURLOPT_POST           => true,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_POSTFIELDS     => http_build_query($postData),
            CURLOPT_TIMEOUT        => 8,
            CURLOPT_CONNECTTIMEOUT => 5,
        ]);
        $rawResponse = curl_exec($ch);
        curl_close($ch);
    } else {
        $ctx = stream_context_create([
            'http' => [
                'method'  => 'POST',
                'header'  => "Content-Type: application/x-www-form-urlencoded\r\n",
                'content' => http_build_query($postData),
                'timeout' => 8,
            ],
        ]);
        $rawResponse = @file_get_contents('https://challenges.cloudflare.com/turnstile/v0/siteverify', false, $ctx);
    }

    if ($rawResponse === false) {
        return ['ok' => false, 'error' => 'No se pudo validar la verificación de seguridad con Cloudflare. Intenta nuevamente.'];
    }

    $decoded = json_decode((string) $rawResponse, true);
    if (!is_array($decoded) || empty($decoded['success'])) {
        return ['ok' => false, 'error' => 'La verificación de seguridad expiró o es inválida. Intenta nuevamente.'];
    }

    return ['ok' => true, 'error' => ''];
}

function checkRateLimit(string $ip, int $maxRequests = 5, int $windowSeconds = 900): bool
{
    $file = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'ud_portfolio_rl_' . hash('sha256', $ip) . '.json';
    $now = time();
    $timestamps = [];

    if (is_file($file)) {
        $raw = @file_get_contents($file);
        if ($raw !== false) {
            $parsed = json_decode($raw, true);
            if (is_array($parsed)) {
                $timestamps = array_values(array_filter($parsed, static function ($ts) use ($now, $windowSeconds): bool {
                    return is_int($ts) && ($now - $ts) < $windowSeconds;
                }));
            }
        }
    }

    if (count($timestamps) >= $maxRequests) {
        return false;
    }

    $timestamps[] = $now;
    @file_put_contents($file, json_encode($timestamps), LOCK_EX);
    return true;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(405, ['ok' => false, 'error' => 'Método no permitido.']);
}

// Leer JSON o POST clásico
$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
$input = [];
if (stripos($contentType, 'application/json') !== false) {
    $rawBody = file_get_contents('php://input');
    $decodedBody = json_decode((string) $rawBody, true);
    if (is_array($decodedBody)) {
        $input = $decodedBody;
    }
} else {
    $input = $_POST;
}

$getField = static function (string $key) use ($input): string {
    return trim((string) ($input[$key] ?? ''));
};

// 1. Honeypot anti-bot (si un bot rellena este campo oculto, responder OK silencioso sin enviar correo)
$honeypot = $getField('website');
if ($honeypot !== '') {
    jsonResponse(200, ['ok' => true, 'message' => '¡Mensaje enviado!']);
}

// 2. Tiempo mínimo de llenado (2.5 segundos) para frenar envíos instantáneos automatizados
$startedAtMs = (int) ($input['formStartedAt'] ?? 0);
if ($startedAtMs > 0) {
    $elapsedMs = (int) round(microtime(true) * 1000) - $startedAtMs;
    if ($elapsedMs < 2500) {
        jsonResponse(400, ['ok' => false, 'error' => 'Por favor espera unos segundos antes de enviar el mensaje.']);
    }
}

// 3. Rate-limit por IP (máx. 5 envíos cada 15 minutos)
$clientIp = getClientIp();
if (!isLocalEnv() && !checkRateLimit($clientIp, 5, 900)) {
    jsonResponse(429, ['ok' => false, 'error' => 'Has enviado demasiados mensajes recientemente. Intenta en unos minutos.']);
}

// 4. Cargar configuración de Turnstile y correo
$cfgFile = __DIR__ . '/turnstile.config.php';
$cfg = is_file($cfgFile) ? (require $cfgFile) : [];

$secretKey  = (string) ($cfg['secret_key'] ?? (getenv('TURNSTILE_SECRET_KEY') ?: ''));
$toEmail    = (string) ($cfg['to_email'] ?? 'guillermo.a.reyes.c@gmail.com');
$fromEmail  = (string) ($cfg['from_email'] ?? 'no-reply@ultradesk.cl');
$fromName   = (string) ($cfg['from_name'] ?? 'Portafolio Guillermo Reyes');

// 5. Verificación real de Cloudflare Turnstile (en producción)
if (!isLocalEnv()) {
    $cfToken = $getField('cf_turnstile_response') ?: $getField('cf-turnstile-response');
    $cfCheck = verifyTurnstile($secretKey, $cfToken, $clientIp);
    if (!$cfCheck['ok']) {
        jsonResponse(403, ['ok' => false, 'error' => $cfCheck['error']]);
    }
}

// 6. Validación estricta de campos
$name    = $getField('name');
$email   = $getField('email');
$subject = $getField('subject');
$message = $getField('message');

if ($name === '' || $email === '' || $subject === '' || $message === '') {
    jsonResponse(400, ['ok' => false, 'error' => 'Completa todos los campos obligatorios.']);
}

if (preg_match('/[\r\n]/', $name) || preg_match('/[\r\n]/', $email) || preg_match('/[\r\n]/', $subject)) {
    jsonResponse(400, ['ok' => false, 'error' => 'Formato de entrada inválido.']);
}

if (mb_strlen($name, 'UTF-8') < 2 || mb_strlen($name, 'UTF-8') > 120) {
    jsonResponse(400, ['ok' => false, 'error' => 'Ingresa un nombre válido.']);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email, 'UTF-8') > 160) {
    jsonResponse(400, ['ok' => false, 'error' => 'Ingresa un correo electrónico válido.']);
}

if (mb_strlen($subject, 'UTF-8') < 2 || mb_strlen($subject, 'UTF-8') > 160) {
    jsonResponse(400, ['ok' => false, 'error' => 'Ingresa un asunto válido.']);
}

if (mb_strlen($message, 'UTF-8') < 5 || mb_strlen($message, 'UTF-8') > 4000) {
    jsonResponse(400, ['ok' => false, 'error' => 'El mensaje debe tener al menos 5 caracteres.']);
}

// 7. Construir correo HTML
$nameSafe    = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
$emailSafe   = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
$subjectSafe = htmlspecialchars($subject, ENT_QUOTES, 'UTF-8');
$messageSafe = nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8'));
$sentDate    = date('d/m/Y H:i:s');
$replyHref   = 'mailto:' . rawurlencode($email) . '?subject=' . rawurlencode('Re: ' . $subject);

$htmlBody = <<<HTML
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Nuevo Contacto — Portafolio</title>
</head>
<body style="margin:0; padding:20px; background-color:#0f172a; font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color:#e2e8f0;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:620px; margin:0 auto; background-color:#1e293b; border:1px solid #334155; border-radius:12px; overflow:hidden;">
    <tr>
      <td style="padding:24px 30px; background:linear-gradient(135deg, #0891b2, #2563eb); border-bottom:1px solid #38bdf8;">
        <h2 style="margin:0; font-size:20px; color:#ffffff; font-weight:700;">Nuevo mensaje desde tu Portafolio</h2>
        <p style="margin:6px 0 0; font-size:13px; color:#e0f2fe;">portafolio.ultradesk.cl &bull; Verificado con Cloudflare Turnstile</p>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 30px;">
        <table width="100%" cellpadding="10" cellspacing="0" border="0" style="font-size:14px; color:#e2e8f0;">
          <tr style="border-bottom:1px solid #334155;">
            <td width="28%" style="font-weight:600; color:#38bdf8;">Nombre:</td>
            <td style="color:#ffffff;"><strong>{$nameSafe}</strong></td>
          </tr>
          <tr style="border-bottom:1px solid #334155;">
            <td style="font-weight:600; color:#38bdf8;">Email:</td>
            <td><a href="mailto:{$emailSafe}" style="color:#38bdf8; text-decoration:none;">{$emailSafe}</a></td>
          </tr>
          <tr style="border-bottom:1px solid #334155;">
            <td style="font-weight:600; color:#38bdf8;">Asunto:</td>
            <td style="color:#ffffff;">{$subjectSafe}</td>
          </tr>
          <tr>
            <td style="font-weight:600; color:#38bdf8;">Fecha:</td>
            <td style="color:#94a3b8;">{$sentDate} (IP: {$clientIp})</td>
          </tr>
        </table>

        <div style="margin-top:22px; padding:18px; background-color:#0f172a; border-left:4px solid #06b6d4; border-radius:6px;">
          <p style="margin:0 0 8px; font-weight:600; font-size:12px; color:#38bdf8; text-transform:uppercase; letter-spacing:0.5px;">Mensaje:</p>
          <div style="font-size:14px; line-height:1.6; color:#f8fafc;">{$messageSafe}</div>
        </div>

        <div style="margin-top:24px; text-align:center;">
          <a href="{$replyHref}" style="display:inline-block; padding:12px 24px; background-color:#0891b2; color:#ffffff; font-weight:600; text-decoration:none; border-radius:8px;">Responder a {$nameSafe}</a>
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:14px 30px; background-color:#0f172a; font-size:12px; color:#64748b; text-align:center; border-top:1px solid #1e293b;">
        Enviado desde <a href="https://portafolio.ultradesk.cl" style="color:#38bdf8; text-decoration:none;">portafolio.ultradesk.cl</a> &bull; Remitente: {$fromEmail}
      </td>
    </tr>
  </table>
</body>
</html>
HTML;

$mailSubject = '=?UTF-8?B?' . base64_encode('[Portafolio] ' . $subject . ' - ' . $name) . '?=';
$encodedFromName = '=?UTF-8?B?' . base64_encode($fromName) . '?=';

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset=UTF-8',
    'From: ' . $encodedFromName . ' <' . $fromEmail . '>',
    'Reply-To: ' . $email,
    'X-Mailer: PHP/' . phpversion(),
];
$headersStr = implode("\r\n", $headers);

// 8. Envío por mail() de cPanel/LiteSpeed (en local solo simula OK)
if (!isLocalEnv()) {
    $sent = @mail($toEmail, $mailSubject, $htmlBody, $headersStr, '-f' . $fromEmail);
    if (!$sent) {
        $sent = @mail($toEmail, $mailSubject, $htmlBody, $headersStr);
    }
    if (!$sent) {
        jsonResponse(500, ['ok' => false, 'error' => 'No se pudo despachar el correo en este momento. Intenta nuevamente o escríbeme directo.']);
    }
}

jsonResponse(200, ['ok' => true, 'message' => '¡Mensaje enviado correctamente!']);

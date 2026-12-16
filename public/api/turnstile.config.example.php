<?php
/**
 * Plantilla de configuración de Cloudflare Turnstile para portafolio.ultradesk.cl
 *
 * Copia este archivo como `turnstile.config.php` en el servidor (ignorado por Git)
 * o define las variables de entorno TURNSTILE_SITE_KEY y TURNSTILE_SECRET_KEY.
 */

if (basename(__FILE__) === basename($_SERVER['SCRIPT_FILENAME'] ?? '')) {
    http_response_code(403);
    exit;
}

return [
    'site_key'      => getenv('TURNSTILE_SITE_KEY') ?: 'TU_SITE_KEY_AQUI',
    'secret_key'    => getenv('TURNSTILE_SECRET_KEY') ?: 'TU_SECRET_KEY_AQUI',
    'to_email'      => 'guillermo.a.reyes.c@gmail.com',
    'from_email'    => 'no-reply@ultradesk.cl',
    'from_name'     => 'Portafolio Guillermo Reyes',
];

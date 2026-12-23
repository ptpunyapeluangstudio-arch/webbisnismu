<?php
/**
 * Penghitung pembaca artikel WebBisnismu.
 *
 * GET  /api/views.php?slug=<slug-artikel>  -> {"slug":"...","views":123}
 * POST /api/views.php?slug=<slug-artikel>  -> tambah 1, lalu kembalikan jumlah terbaru
 *
 * Data disimpan di api/data/views.json (folder itu ditutup dari akses publik).
 * Hanya artikel yang benar-benar ada (blog/<slug>/index.html) yang dihitung.
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function respond(int $code, array $body): void {
    http_response_code($code);
    echo json_encode($body);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method !== 'GET' && $method !== 'POST') {
    respond(405, ['error' => 'method']);
}

$slug = isset($_GET['slug']) ? (string) $_GET['slug'] : '';
if (!preg_match('/^[a-z0-9-]{1,150}$/', $slug)) {
    respond(400, ['error' => 'slug']);
}

// Artikel harus ada di website (folder hasil build: public_html/blog/<slug>/index.html).
$root = dirname(__DIR__);
if (!is_file($root . '/blog/' . $slug . '/index.html')) {
    respond(404, ['error' => 'not_found']);
}

// Kunjungan dari bot/crawler tidak ditambahkan.
$ua = $_SERVER['HTTP_USER_AGENT'] ?? '';
$isBot = $ua === '' || preg_match('/bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|lighthouse|headless/i', $ua);
$increment = $method === 'POST' && !$isBot;

$dir = __DIR__ . '/data';
if (!is_dir($dir) && !mkdir($dir, 0755, true)) {
    respond(500, ['error' => 'storage']);
}
$file = $dir . '/views.json';

$fp = fopen($file, 'c+');
if ($fp === false) {
    respond(500, ['error' => 'storage']);
}
flock($fp, $increment ? LOCK_EX : LOCK_SH);
$raw = stream_get_contents($fp);
$data = json_decode($raw === false || $raw === '' ? '{}' : $raw, true);
if (!is_array($data)) {
    $data = [];
}
$views = (int) ($data[$slug] ?? 0);

if ($increment) {
    $views++;
    $data[$slug] = $views;
    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($data, JSON_PRETTY_PRINT));
    fflush($fp);
}
flock($fp, LOCK_UN);
fclose($fp);

respond(200, ['slug' => $slug, 'views' => $views]);

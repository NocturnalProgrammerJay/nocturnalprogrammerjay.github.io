// Runs the original PHP backend inside the browser. fetch('api/notes') goes to it instead of a web server.
import { PhpWeb } from './php/PhpWeb.mjs';
import sqlite from './php/8.1.mjs';

const files = ['index.php', 'config.php', 'api/auth.php', 'api/baseController.php', 'api/notes.php', 'models/baseModel.php', 'models/note.php'];
const base64 = text => btoa(String.fromCharCode(...new TextEncoder().encode(text)));

async function start() {
  const php = new PhpWeb({ version: '8.1', sharedLibs: [sqlite] });
  let printed = '';
  php.addEventListener('output', e => { printed += e.detail; });
  php.addEventListener('error', e => console.warn('PHP:', e.detail));
  const [code] = await Promise.all([
    Promise.all(files.map(async f => { const r = await fetch(`${f}.txt`); if (!r.ok) throw new Error(`${f} did not load`); return [f, await r.text()]; })),
    php.binary,
  ]);
  for (const dir of ['/app', '/app/api', '/app/models']) await php.mkdir(dir);
  for (const [name, text] of code) await php.writeFile(`/app/${name}`, text);
  // The backend reads a request's body from php://input, so hand it over there.
  await php.run(`<?php chdir('/app');
class RequestBody { public $context; public static $text = ''; private $at = 0;
  function stream_open($path, $mode, $options, &$opened) { return $path === 'php://input'; }
  function stream_read($n) { $part = substr(self::$text, $this->at, $n); $this->at += strlen($part); return $part; }
  function stream_eof() { return $this->at >= strlen(self::$text); }
  function stream_stat() { return []; } }
stream_wrapper_unregister('php'); stream_wrapper_register('php', 'RequestBody');`);
  let first = true;
  return async (method, body) => {
    printed = '';
    await php.run(`<?php RequestBody::$text = base64_decode('${base64(body)}');
$_SERVER['REQUEST_METHOD'] = '${method.replace(/[^A-Z]/g, '')}'; $_SERVER['REQUEST_URI'] = '/api/notes'; $_SERVER['SERVER_PROTOCOL'] = 'HTTP/1.1';
http_response_code(200); ob_start();
try { ${first ? "require '/app/index.php';" : "routeRequest('notes');"} } catch (Throwable $e) { http_response_code(500); echo json_encode(['success' => false, 'message' => 'The server had a problem.']); }
$sent = ob_get_clean(); echo json_encode(['status' => http_response_code(), 'body' => $sent]);`);
    first = false;
    return JSON.parse(printed);
  };
}

const ready = start();
const network = window.fetch.bind(window);
let line = Promise.resolve();
window.fetch = (url, options = {}) => {
  if (url !== 'api/notes') return network(url, options);
  const method = options.method ?? 'GET', body = options.body ?? '';
  const answer = line.then(async () => {
    const serve = await ready, began = performance.now(), { status, body: sent } = await serve(method, body);
    parent.postMessage({ from: 'notes', method, body, status, sent, ms: Math.max(1, Math.round(performance.now() - began)) }, location.origin);
    return new Response(sent, { status, headers: { 'Content-Type': 'application/json' } });
  });
  line = answer.catch(() => {});
  return answer;
};

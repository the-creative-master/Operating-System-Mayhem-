"""Serve the repository's game preview on a single, configurable port."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit
import argparse
import hashlib
import json

ROOT = Path(__file__).resolve().parents[1]


class GamePreview(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        path = unquote(urlsplit(self.path).path)
        if any(part.startswith('.') for part in Path(path).parts if part not in ('/', '')):
            self.send_error(404)
            return
        if path == '/':
            self.send_response(302)
            self.send_header('Location', '/index.html?build=earlier-system6-1')
            self.end_headers()
            return
        if path == '/__build':
            data = json.dumps({'build': 'OSM2 with earlier Garden of Eden encounter', 'file': 'index.html', 'sha256': hashlib.sha256((ROOT / 'index.html').read_bytes()).hexdigest()}).encode()
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Content-Length', str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return
        super().do_GET()

    def send_head(self):
        # Do not let conditional HTML requests reuse an older game build.
        if self.path.split('?', 1)[0].endswith('.html'):
            for header in ('If-Modified-Since', 'If-None-Match'):
                if header in self.headers:
                    del self.headers[header]
        return super().send_head()

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, max-age=0, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        self.send_header('X-Game-Build', 'earlier-system6-1')
        super().end_headers()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=6773)
    args = parser.parse_args()
    print(f'Game preview listening on 0.0.0.0:{args.port}', flush=True)
    ThreadingHTTPServer(('0.0.0.0', args.port), GamePreview).serve_forever()

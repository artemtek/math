#!/usr/bin/env python3
"""Serve the Astro production build (dist/) on the LAN."""

import http.server
import os
import socketserver
import sys

PORT = 8080
DIST = os.path.join(os.path.dirname(__file__), "dist")


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIST, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True


if __name__ == "__main__":
    if not os.path.isdir(DIST):
        print("dist/ not found — run: npm run build", file=sys.stderr)
        sys.exit(1)
    with Server(("0.0.0.0", PORT), Handler) as httpd:
        print(f"serving dist/ on 0.0.0.0:{PORT}", flush=True)
        httpd.serve_forever()
# Local preview server for bunka.world: serves this folder at http://localhost:8000
# and tells the browser never to cache, so edits always show after a refresh.
import http.server, os, webbrowser, threading
os.chdir(os.path.dirname(os.path.abspath(__file__)))
class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()
PORT = 8000
threading.Timer(1, lambda: webbrowser.open(f"http://localhost:{PORT}/")).start()
print(f"bunka.world running at http://localhost:{PORT}/  (close this window to stop)")
http.server.ThreadingHTTPServer(("localhost", PORT), NoCache).serve_forever()

"""Local dev server for the Python API. Run: python scripts/dev_api.py
Next.js (npm run dev) proxies /api/* here via next.config.mjs."""

import importlib.util
import pathlib
from http.server import HTTPServer

API_DIR = pathlib.Path(__file__).resolve().parent.parent / "api"
spec = importlib.util.spec_from_file_location("contact", API_DIR / "contact.py")
contact = importlib.util.module_from_spec(spec)
spec.loader.exec_module(contact)

if __name__ == "__main__":
    server = HTTPServer(("127.0.0.1", 5328), contact.handler)
    print("Python API running at http://127.0.0.1:5328/api/contact")
    server.serve_forever()

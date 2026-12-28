"""Run with python tests/login.py using Node 22.13+, Python Playwright and Chromium."""
from pathlib import Path
from shutil import which
from socket import socket
from subprocess import Popen
from tempfile import TemporaryDirectory
from time import sleep
from urllib.request import urlopen
import os

from playwright.sync_api import sync_playwright, expect


def check(browser, url):
    page = browser.new_page(service_workers="block")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(url)
    sync = "**/api/sync?*"
    page.route(sync, lambda r: r.fulfill(status=503, json={"error": "sync failed"}))

    def login():
        page.fill("#l-user", "admin")
        page.fill("#l-pass", "1234")  # Fresh local SQLite fixture only
        page.click("#l-btn")

    login()
    expect(page.locator("#toasts")).to_have_text("sync failed")
    expect(page.locator("#l-btn")).to_be_enabled()
    page.unroute(sync)
    login()
    expect(page.locator(".app")).to_be_visible()
    assert not errors, errors
    page.close()

    # Both the database and the network are unavailable on a fresh device.
    page = browser.new_page(service_workers="block")
    page.add_init_script("indexedDB.open = () => ({})")
    page.route("**/api/ping", lambda r: r.abort())
    page.goto(url)
    expect(page.locator("#retry-start")).to_be_visible(timeout=7000)
    expect(page.locator("#splash")).to_have_count(0)
    page.unroute("**/api/ping")
    page.click("#retry-start")
    expect(page.locator("#l-user")).to_be_visible()
    page.close()


if __name__ == "__main__":
    with socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = str(sock.getsockname()[1])
    with TemporaryDirectory(dir=Path.cwd()) as tmp, sync_playwright() as pw:
        url = f"http://127.0.0.1:{port}/admin"
        env = dict(os.environ, PORT=port, HOST="127.0.0.1", DB_FILE=f"{tmp}/test.sqlite")
        server = Popen(["node", "server.js"], cwd=Path(__file__).resolve().parents[1], env=env)
        try:
            for _ in range(50):
                if server.poll() is not None:
                    raise RuntimeError("Local test server exited")
                try:
                    with urlopen(url, timeout=1):
                        break
                except OSError:
                    sleep(0.1)
            else:
                raise RuntimeError("Local test server unavailable")
            check(pw.chromium.launch(executable_path=which("chromium")), url)
        finally:
            server.terminate()
            server.wait()

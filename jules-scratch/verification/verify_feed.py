from playwright.sync_api import sync_playwright
import os

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Go to the page on the local server
        page.goto("http://localhost:8000")

        # Set a mock token in localStorage to simulate a logged-in user
        page.evaluate("() => { localStorage.setItem('authToken', 'mock-test-token'); }")

        # Reload the page for the script to detect the token
        page.goto("http://localhost:8000")

        # Now wait for the feeds container to have content
        page.wait_for_selector("#feeds .feed-card", timeout=15000)

        # Give a little extra time for images to potentially load
        page.wait_for_timeout(1000)

        page.screenshot(path="jules-scratch/verification/verification.png")
        browser.close()

if __name__ == "__main__":
    run()

from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch()
    context = browser.new_context()
    page = context.new_page()

    # Go to the home page
    page.goto("http://localhost:8000")

    # Set a mock token to bypass login
    page.evaluate("() => { localStorage.setItem('authToken', 'mock-token'); }")

    # Reload the page to apply the token
    page.goto("http://localhost:8000")

    # Wait for the posts to be loaded
    page.wait_for_selector('.feed-card')

    # Take a screenshot of the light theme
    page.screenshot(path="jules-scratch/verification/light-theme.png")

    # Click the theme button
    page.click("#themeButton")

    # Wait for the theme change animation
    page.wait_for_timeout(500)

    # Take a screenshot of the dark theme
    page.screenshot(path="jules-scratch/verification/dark-theme.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)

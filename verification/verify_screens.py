from playwright.sync_api import sync_playwright
import time

def verify_screens():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            viewport={"width": 430, "height": 932},
            user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
        )
        page = context.new_page()

        # 1. Home Screen
        try:
            page.goto("http://localhost:5173/")
            page.wait_for_selector("text=OD Calculator", timeout=10000)
            page.screenshot(path="verification/screen_10_home.png")
            print("Home screen captured.")
        except Exception as e:
            print(f"Failed to capture Home: {e}")

        # 2. Reconciler Screen
        try:
            page.goto("http://localhost:5173/upload")
            page.wait_for_selector("text=Statement Reconciler", timeout=5000)
            page.screenshot(path="verification/screen_1_reconciler.png")
            print("Reconciler screen captured.")
        except Exception as e:
            print(f"Failed to capture Reconciler: {e}")

        # 3. OD Calculator Screen
        try:
            page.goto("http://localhost:5173/calculator")
            page.wait_for_selector("text=Calculation Period", timeout=5000)
            page.screenshot(path="verification/screen_7_calculator.png")
            print("Calculator screen captured.")
        except Exception as e:
            print(f"Failed to capture Calculator: {e}")

        browser.close()

if __name__ == "__main__":
    verify_screens()

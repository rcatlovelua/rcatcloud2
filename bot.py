import os
import time
import requests

TOKEN = os.getenv("BOT_TOKEN")
if not TOKEN:
    raise RuntimeError("Set the BOT_TOKEN environment variable first")

API = f"https://api.telegram.org/bot{TOKEN}"

def main():
    offset = 0
    print("Telegram bot started")

    while True:
        try:
            response = requests.get(
                f"{API}/getUpdates",
                params={"offset": offset, "timeout": 30},
                timeout=35,
            )
            response.raise_for_status()

            for update in response.json().get("result", []):
                offset = update["update_id"] + 1
                message = update.get("message", {})
                text = message.get("text")
                chat_id = message.get("chat", {}).get("id")

                if text and chat_id:
                    requests.post(
                        f"{API}/sendMessage",
                        json={"chat_id": chat_id, "text": f"You said: {text}"},
                        timeout=10,
                    ).raise_for_status()

        except requests.RequestException as error:
            print("Telegram API error:", error)
            time.sleep(3)

if __name__ == "__main__":
    main()

from twilio.rest import Client
import os
from dotenv import load_dotenv

load_dotenv()

class AlertAgent:

    def __init__(self):

        self.client = Client(
            os.getenv("TWILIO_ACCOUNT_SID"),
            os.getenv("TWILIO_AUTH_TOKEN")
        )

        self.from_phone = os.getenv("TWILIO_PHONE")
        self.to_phone = os.getenv("USER_PHONE")

    def send_sms(self, medicines):

        for m in medicines:

            msg = f"⚠ PharmaGuard: {m.name} expires on {m.expiry_date}"

            self.client.messages.create(
                body=msg,
                from_=self.from_phone,
                to=self.to_phone
            )
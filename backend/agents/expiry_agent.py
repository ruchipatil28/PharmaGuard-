from datetime import date, timedelta
from database.db import SessionLocal, Medicine

class ExpiryAgent:

    def check_expiry(self):

        db = SessionLocal()

        meds = db.query(Medicine).all()

        expiring = []

        for m in meds:

            if m.expiry_date <= date.today() + timedelta(days=30):
                expiring.append(m)

        db.close()

        return expiring
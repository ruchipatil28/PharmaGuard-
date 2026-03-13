from fastapi import FastAPI
from database.db import SessionLocal, Medicine

from agents.expiry_agent import ExpiryAgent
from agents.restock_agent import RestockAgent
from agents.alert_agent import AlertAgent

app = FastAPI()

expiry_agent = ExpiryAgent()
restock_agent = RestockAgent()
alert_agent = AlertAgent()

@app.get("/inventory")
def inventory():

    db = SessionLocal()

    meds = db.query(Medicine).all()

    result = []

    for m in meds:
        result.append({
            "name": m.name,
            "batch_no": m.batch_no,
            "quantity": m.quantity,
            "expiry_date": m.expiry_date
        })

    db.close()

    return result


@app.get("/check_and_alert")
def alerts():

    expiring = expiry_agent.check_expiry()

    alert_agent.send_sms(expiring)

    result = []

    for m in expiring:
        result.append({
            "name": m.name,
            "expiry_date": m.expiry_date
        })

    return result


@app.get("/restock")
def restock():

    db = SessionLocal()

    meds = db.query(Medicine).all()

    return restock_agent.suggest(meds)
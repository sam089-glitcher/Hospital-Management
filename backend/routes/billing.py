from flask import Blueprint, request, jsonify
from utils.db import connect

billing = Blueprint("billing", __name__)


# GET ALL

@billing.route("/", methods=["GET"])
def get_all():

    conn = connect()
    c = conn.cursor()

    c.execute("SELECT * FROM billing")

    data = c.fetchall()

    conn.close()

    return jsonify(data)



# ADD BILL

@billing.route("/", methods=["POST"])
def add():

    d = request.json

    amount = int(d["amount"])
    tax = int(d["tax"])

    total = amount + tax

    conn = connect()
    c = conn.cursor()

    c.execute(
        """
        INSERT INTO billing
        (patient,amount,tax,total)
        VALUES(?,?,?,?)
        """,
        (
            d["patient"],
            amount,
            tax,
            total,
        ),
    )

    conn.commit()
    conn.close()

    return {"msg": "ok"}
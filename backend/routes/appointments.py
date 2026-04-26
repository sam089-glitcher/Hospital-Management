from flask import Blueprint, request, jsonify
from utils.db import connect

appointments = Blueprint("appointments", __name__)


# GET ALL

@appointments.route("/", methods=["GET"])
def get_all():

    conn = connect()
    c = conn.cursor()

    c.execute("SELECT * FROM appointments")

    data = c.fetchall()

    conn.close()

    return jsonify(data)



# ADD

@appointments.route("/", methods=["POST"])
def add():

    d = request.json

    conn = connect()
    c = conn.cursor()

    c.execute(
        """
        INSERT INTO appointments
        (patient,doctor,date,priority,status)
        VALUES(?,?,?,?,?)
        """,
        (
            d["patient"],
            d["doctor"],
            d["date"],
            d["priority"],
            "Pending",
        ),
    )

    conn.commit()
    conn.close()

    return {"msg": "ok"}
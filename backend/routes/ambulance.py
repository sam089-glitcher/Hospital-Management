from flask import Blueprint, request, jsonify
from utils.db import connect

ambulance = Blueprint("ambulance", __name__)


# ================= GET ALL =================

@ambulance.route("/", methods=["GET"])
def get_all():

    conn = connect()
    c = conn.cursor()

    c.execute("SELECT * FROM ambulance")

    data = c.fetchall()

    conn.close()

    return jsonify(data)



# ================= ADD =================

@ambulance.route("/", methods=["POST"])
def add():

    d = request.json

    conn = connect()
    c = conn.cursor()

    c.execute(
        """
        INSERT INTO ambulance
        (vehicle, driver, status)
        VALUES (?, ?, ?)
        """,
        (
            d["vehicle"],
            d["driver"],
            d["status"],
        ),
    )

    conn.commit()
    conn.close()

    return {"msg": "ambulance added"}



# ================= DELETE =================

@ambulance.route("/<int:id>", methods=["DELETE"])
def delete(id):

    conn = connect()
    c = conn.cursor()

    c.execute(
        "DELETE FROM ambulance WHERE id=?",
        (id,),
    )

    conn.commit()
    conn.close()

    return {"msg": "deleted"}
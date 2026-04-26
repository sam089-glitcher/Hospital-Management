from flask import Blueprint, request, jsonify
from utils.db import connect

doctors = Blueprint("doctors", __name__)


# GET

@doctors.route("/", methods=["GET"])
def get_doctors():

    conn = connect()
    c = conn.cursor()

    c.execute("SELECT * FROM doctors")

    data = c.fetchall()

    conn.close()

    return jsonify(data)



# ADD

@doctors.route("/", methods=["POST"])
def add_doctor():

    data = request.json

    conn = connect()
    c = conn.cursor()

    c.execute(
        """
        INSERT INTO doctors(
            name,
            specialization,
            phone,
            email,
            fees
        )
        VALUES(?,?,?,?,?)
        """,
        (
            data["name"],
            data["specialization"],
            data["phone"],
            data["email"],
            data["fees"],
        ),
    )

    conn.commit()
    conn.close()

    return {"msg": "added"}



# DELETE

@doctors.route("/<int:id>", methods=["DELETE"])
def delete_doctor(id):

    conn = connect()
    c = conn.cursor()

    c.execute(
        "DELETE FROM doctors WHERE id=?",
        (id,),
    )

    conn.commit()
    conn.close()

    return {"msg": "deleted"}
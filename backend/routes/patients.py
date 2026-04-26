from flask import Blueprint, request, jsonify
from utils.db import connect

patients = Blueprint("patients", __name__)


# GET ALL

@patients.route("/", methods=["GET"])
def get_patients():

    conn = connect()
    c = conn.cursor()

    c.execute("SELECT * FROM patients")

    data = c.fetchall()

    conn.close()

    return jsonify(data)



# ADD PATIENT

@patients.route("/", methods=["POST"])
def add_patient():

    data = request.json

    conn = connect()
    c = conn.cursor()

    c.execute(
        """
        INSERT INTO patients
        (name,age,gender,phone,address,symptoms,doctor,date)
        VALUES(?,?,?,?,?,?,?,?)
        """,
        (
            data["name"],
            data["age"],
            data["gender"],
            data["phone"],
            data["address"],
            data["symptoms"],
            data["doctor"],
            data["date"],
        ),
    )

    conn.commit()
    conn.close()

    return {"msg": "added"}
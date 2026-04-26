from flask import Blueprint, request, jsonify
from utils.db import connect

complaints = Blueprint("complaints", __name__)


# GET ALL

@complaints.route("/", methods=["GET"])
def get_all():

    conn = connect()
    c = conn.cursor()

    c.execute("SELECT * FROM complaints")

    data = c.fetchall()

    conn.close()

    return jsonify(data)



# ADD

@complaints.route("/", methods=["POST"])
def add():

    d = request.json

    conn = connect()
    c = conn.cursor()

    c.execute(
        """
        INSERT INTO complaints
        (name, complaint, status)
        VALUES (?, ?, ?)
        """,
        (
            d["name"],
            d["complaint"],
            "Open",
        ),
    )

    conn.commit()
    conn.close()

    return {"msg": "complaint added"}



# DELETE

@complaints.route("/<int:id>", methods=["DELETE"])
def delete(id):

    conn = connect()
    c = conn.cursor()

    c.execute(
        "DELETE FROM complaints WHERE id=?",
        (id,),
    )

    conn.commit()
    conn.close()

    return {"msg": "deleted"}
from flask import Blueprint, request, jsonify
from utils.db import connect

visitors = Blueprint("visitors", __name__)


# GET ALL

@visitors.route("/", methods=["GET"])
def get_all():

    conn = connect()
    c = conn.cursor()

    c.execute("SELECT * FROM visitors")

    data = c.fetchall()

    conn.close()

    return jsonify(data)



# ADD

@visitors.route("/", methods=["POST"])
def add():

    d = request.json

    conn = connect()
    c = conn.cursor()

    c.execute(
        """
        INSERT INTO visitors
        (name, purpose, date)
        VALUES (?, ?, ?)
        """,
        (
            d["name"],
            d["purpose"],
            d["date"],
        ),
    )

    conn.commit()
    conn.close()

    return {"msg": "visitor added"}



# DELETE

@visitors.route("/<int:id>", methods=["DELETE"])
def delete(id):

    conn = connect()
    c = conn.cursor()

    c.execute(
        "DELETE FROM visitors WHERE id=?",
        (id,),
    )

    conn.commit()
    conn.close()

    return {"msg": "deleted"}
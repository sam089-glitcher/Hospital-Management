from flask import Blueprint, request, jsonify
from utils.db import connect

cms = Blueprint("cms", __name__)


@cms.route("/", methods=["POST"])
def add():

    d = request.json

    conn = connect()
    c = conn.cursor()

    c.execute(
        """
        INSERT INTO cms
        (type, name, date)
        VALUES (?, ?, ?)
        """,
        (
            d["type"],
            d["name"],
            d["date"],
        ),
    )

    conn.commit()
    conn.close()

    return {"msg": "cms added"}
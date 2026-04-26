from flask import Blueprint, jsonify
from utils.db import connect

audit = Blueprint("audit", __name__)


# GET ALL LOGS

@audit.route("/", methods=["GET"])
def get_all():

    conn = connect()
    c = conn.cursor()

    c.execute("SELECT * FROM audit")

    data = c.fetchall()

    conn.close()

    return jsonify(data)
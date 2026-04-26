from flask import Blueprint, request, jsonify
from utils.db import connect
from utils.auth import verify

stats = Blueprint("stats", __name__)


@stats.route("/", methods=["GET"])
def get_stats():

    token = request.headers.get("token")

    user = verify(token)

    if not user:
        return {"msg": "no auth"}

    conn = connect()
    c = conn.cursor()

    c.execute("SELECT COUNT(*) FROM patients")
    p = c.fetchone()[0]

    c.execute("SELECT COUNT(*) FROM doctors")
    d = c.fetchone()[0]

    c.execute("SELECT COUNT(*) FROM users")
    u = c.fetchone()[0]

    conn.close()

    return jsonify({
        "patients": p,
        "doctors": d,
        "users": u
    })
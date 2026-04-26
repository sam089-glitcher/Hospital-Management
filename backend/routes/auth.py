from flask import Blueprint, request, jsonify
from utils.db import connect

# create blueprint FIRST
auth = Blueprint("auth", __name__)


# ---------------- REGISTER ----------------

@auth.route("/register", methods=["POST"])
def register():

    data = request.json

    conn = connect()
    c = conn.cursor()

    c.execute(
        "INSERT INTO users(username,password,role) VALUES(?,?,?)",
        (
            data["username"],
            data["password"],
            data["role"],
        ),
    )

    conn.commit()
    conn.close()

    return {"msg": "registered"}


# ---------------- LOGIN ----------------

@auth.route("/login", methods=["POST"])
def login():

    data = request.json

    conn = connect()
    c = conn.cursor()

    c.execute(
        "SELECT * FROM users WHERE username=? AND password=?",
        (
            data["username"],
            data["password"],
        ),
    )

    user = c.fetchone()

    conn.close()

    if user:

        return jsonify({
            "success": True,
            "role": user[3]
        })

    return {"success": False}
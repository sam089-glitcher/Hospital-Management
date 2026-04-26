from flask import Blueprint, jsonify

zoom = Blueprint("zoom", __name__)


@zoom.route("/")
def test():

    return {"msg": "zoom api ready"}
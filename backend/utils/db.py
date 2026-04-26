import sqlite3
import os

BASE = os.path.dirname(os.path.dirname(__file__))

DB = os.path.join(BASE, "hospital.db")


def connect():
    return sqlite3.connect(DB)
from utils.db import connect


def create_tables():

    conn = connect()
    c = conn.cursor()

    # USERS

    c.execute("""
    CREATE TABLE IF NOT EXISTS users(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT,
        password TEXT,
        role TEXT
    )
    """)

    # PATIENTS

    c.execute("""
    CREATE TABLE IF NOT EXISTS patients(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        age TEXT,
        gender TEXT,
        phone TEXT,
        address TEXT,
        symptoms TEXT,
        doctor TEXT,
        date TEXT
    )
    """)

    # DOCTORS

    c.execute("""
    CREATE TABLE IF NOT EXISTS doctors(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        specialization TEXT,
        phone TEXT,
        email TEXT,
        fees TEXT
    )
    """)

    # BILLING

    c.execute("""
    CREATE TABLE IF NOT EXISTS billing(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        patient TEXT,
        amount TEXT,
        tax TEXT,
        total TEXT
    )
    """)

    conn.commit()
    conn.close()
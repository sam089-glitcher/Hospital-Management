from flask import Flask
from flask_cors import CORS

from models.patient_model import create_tables

# ===== ROUTES =====

from routes.auth import auth
from routes.patients import patients
from routes.doctors import doctors
from routes.appointments import appointments
from routes.billing import billing
from routes.ambulance import ambulance
from routes.visitors import visitors
from routes.complaints import complaints
from routes.audit import audit
from routes.cms import cms
from routes.zoom import zoom


app = Flask(__name__)
CORS(app)


# ===== CREATE TABLES =====

create_tables()


# ===== REGISTER ROUTES =====

app.register_blueprint(auth, url_prefix="/auth")
app.register_blueprint(patients, url_prefix="/patients")
app.register_blueprint(doctors, url_prefix="/doctors")
app.register_blueprint(appointments, url_prefix="/appointments")
app.register_blueprint(billing, url_prefix="/billing")
app.register_blueprint(ambulance, url_prefix="/ambulance")
app.register_blueprint(visitors, url_prefix="/visitors")
app.register_blueprint(complaints, url_prefix="/complaints")
app.register_blueprint(audit, url_prefix="/audit")
app.register_blueprint(cms, url_prefix="/cms")
app.register_blueprint(zoom, url_prefix="/zoom")


# ===== TEST ROUTE =====

@app.route("/")
def home():
    return {"msg": "HMS backend running"}


# ===== RUN =====

if __name__ == "__main__":
    app.run(debug=True)
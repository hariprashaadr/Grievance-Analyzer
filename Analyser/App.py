from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import os
import hashlib
import csv
import joblib


app = Flask(__name__)
CORS(app)


MODEL_PATH = "models/dept_pipeline.pkl"
USER_FILE = "users.csv"

if os.path.exists(MODEL_PATH):
    model = joblib.load(MODEL_PATH)
else:
    model = None




def hash_password(password: str):
    """Hash password using SHA256"""
    return hashlib.sha256(password.encode()).hexdigest()


def user_exists(email: str):
    """Check if user already exists in CSV"""
    if not os.path.exists(USER_FILE):
        return False
    with open(USER_FILE, newline="", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            if row["email"].lower() == email.lower():
                return True
    return False


def validate_user(email: str, password: str):
    """Check if credentials are valid"""
    if not os.path.exists(USER_FILE):
        return False
    password_hash = hash_password(password)
    with open(USER_FILE, newline="", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            if row["email"].lower() == email.lower() and row["password_hash"] == password_hash:
                return True
    return False




@app.route("/api/signup", methods=["POST"])
def signup():
    """Register a new user"""
    data = request.get_json()
    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "").strip()

    if not (name and email and password):
        return jsonify({"error": "All fields are required"}), 400

    if user_exists(email):
        return jsonify({"error": "User already exists"}), 400

    # Create file if not exists
    file_exists = os.path.exists(USER_FILE)
    with open(USER_FILE, "a", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        if not file_exists:
            writer.writerow(["name", "email", "password_hash"])
        writer.writerow([name, email, hash_password(password)])

    return jsonify({"message": "Signup successful"}), 200


@app.route("/api/login", methods=["POST"])
def login():
    """Authenticate existing user"""
    data = request.get_json()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "").strip()

    if not (email and password):
        return jsonify({"error": "Email and password required"}), 400

    if validate_user(email, password):
        return jsonify({"message": "Login successful", "email": email}), 200
    else:
        return jsonify({"error": "Invalid credentials"}), 401




@app.route("/api/analyze", methods=["POST"])
def analyze_grievance():
    """Handle grievance text and predict department"""
    data = request.get_json()
    grievance_text = data.get("text", "").strip()

    if not grievance_text:
        return jsonify({"error": "No grievance text provided"}), 400

    if model is None:
        return jsonify({"error": "Model not loaded"}), 500

    try:
        prediction = model.predict([grievance_text])[0]
        return jsonify({"department": prediction}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500



@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "Grievance Analyzer API is running successfully!"})



if __name__ == "__main__":
    print("🚀 Starting Flask backend for Grievance Analyzer...")
    app.run(host="127.0.0.1", port=5000, debug=True)

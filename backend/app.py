from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np

app = Flask(__name__)
CORS(app)

# Load model and scaler
model = pickle.load(open("model.pkl", "rb"))
scaler = pickle.load(open("scaler.pkl", "rb"))

@app.route("/")
def home():
    return "Backend Running Successfully"

@app.route("/predict", methods=["POST"])
def predict():

    data = request.json

    input_data = np.array([[
        data["pregnancies"],
        data["glucose"],
        data["blood_pressure"],
        data["skin_thickness"],
        data["insulin"],
        data["bmi"],
        data["diabetes_pedigree_function"],
        data["age"]
    ]])

    # Scale input
    input_data = scaler.transform(input_data)

    # Predict
    prediction = model.predict(input_data)[0]

    # Probability
    probability = model.predict_proba(input_data)[0][1]

    # Reasons
    reasons = []

    if data["glucose"] > 140:
        reasons.append("High glucose level")

    if data["bmi"] > 30:
        reasons.append("High BMI")

    if data["age"] > 45:
        reasons.append("Age risk factor")

    # Prediction details
    if prediction == 1:

        status = "High Diabetes Risk"

        details = {
            "condition": "Patient may have diabetes symptoms",
            "advice": [
                "Consult a doctor",
                "Reduce sugar intake",
                "Exercise regularly",
                "Monitor glucose levels"
            ]
        }

    else:

        status = "Low Diabetes Risk"

        details = {
            "condition": "Patient appears healthy",
            "advice": [
                "Maintain healthy lifestyle",
                "Exercise regularly",
                "Eat balanced diet"
            ]
        }

    return jsonify({
        "prediction": int(prediction),
        "status": status,
        "probability": float(probability),
        "reasons": reasons,
        "details": details
    })

if __name__ == "__main__":
    app.run(debug=True)
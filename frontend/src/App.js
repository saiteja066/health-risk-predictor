import React, { useState } from "react";

import "./App.css";

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

import { Doughnut } from "react-chartjs-2";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import { auth } from "./firebase";

ChartJS.register(ArcElement, Tooltip, Legend);

function App() {
  // Form data
  const [formData, setFormData] = useState({
    pregnancies: "",
    glucose: "",
    blood_pressure: "",
    skin_thickness: "",
    insulin: "",
    bmi: "",
    diabetes_pedigree_function: "",
    age: "",
  });

  // Result
  const [result, setResult] = useState(null);

  // Dark mode
  const [darkMode, setDarkMode] = useState(true);

  // Auth states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);

  // Handle form input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: Number(e.target.value),
    });
  };

  // Signup
  const handleSignup = async () => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      setUser(userCredential.user);

      alert("Signup successful");
    } catch (error) {
      alert(error.message);
    }
  };

  // Login
  const handleLogin = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );

      setUser(userCredential.user);

      alert("Login successful");
    } catch (error) {
      alert(error.message);
    }
  };

  // Logout
  const handleLogout = async () => {
    await signOut(auth);

    setUser(null);

    alert("Logged out");
  };

  // Prediction submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://health-risk-backend-x4h6.onrender.com/predict",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(formData),
        },
      );

      const data = await response.json();

      setResult(data);
    } catch (error) {
      console.error(error);

      alert("Backend connection failed");
    }
  };

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <div className="card">
        <h1>Health Risk Predictor</h1>

        {/* Dark Mode Toggle */}
        <div className="top-buttons">
          {/* Dark Mode Toggle */}
          <button className="toggle-btn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>

          {/* Logout Button */}
          {user && (
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          )}
        </div>

        {/* IF USER NOT LOGGED IN */}
        {!user ? (
          <div className="auth-box">
            <input
              type="email"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={handleSignup}>Signup</button>

            <button onClick={handleLogin}>Login</button>
          </div>
        ) : (
          <>
            {/* PREDICTION FORM */}
            <form onSubmit={handleSubmit} className="form-grid">
              <input
                type="number"
                name="pregnancies"
                placeholder="Pregnancies"
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="glucose"
                placeholder="Glucose"
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="blood_pressure"
                placeholder="Blood Pressure"
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="skin_thickness"
                placeholder="Skin Thickness"
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="insulin"
                placeholder="Insulin"
                onChange={handleChange}
                required
              />

              <input
                type="number"
                step="0.1"
                name="bmi"
                placeholder="BMI"
                onChange={handleChange}
                required
              />

              <input
                type="number"
                step="0.01"
                name="diabetes_pedigree_function"
                placeholder="Pedigree Function"
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="age"
                placeholder="Age"
                onChange={handleChange}
                required
              />

              <button type="submit" className="predict-btn">
                Predict Risk
              </button>
            </form>

            {/* RESULT */}
            {result && (
              <div className="result">
                <h2>{result.status}</h2>

                <p>Probability: {(result.probability * 100).toFixed(2)}%</p>

                {/* CHART */}
                <div className="chart-container">
                  <Doughnut
                    data={{
                      labels: ["Risk", "Safe"],

                      datasets: [
                        {
                          data: [
                            result.probability * 100,
                            100 - result.probability * 100,
                          ],

                          backgroundColor: ["#ef4444", "#22c55e"],
                        },
                      ],
                    }}
                  />
                </div>

                <h3>Possible Condition</h3>

                <p>{result.details.condition}</p>

                {/* REASONS */}
                <div className="reasons">
                  <h3>Reasons</h3>

                  <ul>
                    {result.reasons.map((reason, index) => (
                      <li key={index}>{reason}</li>
                    ))}
                  </ul>
                </div>

                {/* ADVICE */}
                <div className="advice">
                  <h3>Health Advice</h3>

                  <ul>
                    {result.details.advice.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
export default App;

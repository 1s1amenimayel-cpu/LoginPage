import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./ForgotPassword.css";

const ForgotPassword = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleSendCode = async (ev) => {
    ev.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/send-reset-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.success) {
        alert("Reset code sent to your email!");
        navigate("/reset-password", { state: { email } }); 
      } else {
        alert("Email not found.");
      }
    } catch (err) {
      console.error("Forgot password error:", err);
    }
  };

  return (
    <div className="forgot-container">
      <div className="forgot-card">
        <h2 className="forgot-title">{t("reset.title")}</h2>
        <p className="forgot-subtitle">{t("reset.subtitle")}</p>

        <form onSubmit={handleSendCode} className="forgot-form">
          <input
            type="email"
            placeholder={t("input.email")}
            value={email}
            onChange={(ev) => setEmail(ev.target.value)}
            required
          />
          <button type="submit" className="continue-btn">
            {t("reset.sendCode")}
          </button>
        </form>

        <p className="back-link" onClick={() => navigate("/")}>
          ← {t("backToLogin")}
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;

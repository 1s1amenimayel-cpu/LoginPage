import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./ResetPassword.css";

const ResetPassword = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "";
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleReset = async (ev) => {
    ev.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code, newPassword }),
      });
      const data = await res.json();

      if (data.success) {
        alert("Password successfully reset!");
        navigate("/"); // back to login
      } else {
        alert("Invalid code or error resetting password.");
      }
    } catch (err) {
      console.error("Reset password error:", err);
    }
  };

  return (
    <div className="reset-container">
      <div className="reset-card">
        <h2 className="reset-title">{t("reset.title")}</h2>
        <p className="reset-subtitle">{t("reset.subtitle")}</p>

        <form onSubmit={handleReset} className="reset-form">
          <input
            type="text"
            placeholder={t("reset.code")}
            value={code}
            onChange={(ev) => setCode(ev.target.value)}
            required
          />
          <input
            type="password"
            placeholder={t("reset.newPassword")}
            value={newPassword}
            onChange={(ev) => setNewPassword(ev.target.value)}
            required
          />
          <button type="submit" className="continue-btn">
            {t("reset.submit")}
          </button>
        </form>

        <p className="back-link" onClick={() => navigate("/")}>
          ← {t("reset.backToLogin")}
        </p>
      </div>
    </div>
  );
};

export default ResetPassword;

       
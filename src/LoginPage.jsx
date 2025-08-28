import React, {useState, useEffect} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import Select, { components } from "react-select";
import enFlag from "./assets/flags/en.png";
import frFlag from "./assets/flags/fr.png";
import arFlag from "./assets/flags/ar.png";

import "./styles.css";
const LoginPage = () => {
    const { t, i18n } = useTranslation();
    const [mode, setMode] = useState("login");
    //const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [code, setCode] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe ]= useState(false);
    const [newPassword, setNewPassword] = useState("");
    
    const languageOptions = [
    { value: "en", label: "EN", flag: enFlag },
    { value: "fr", label: "FR", flag: frFlag },
    { value: "ar", label: "AR", flag: arFlag },
  ];
   const Option = (props) => (
    <components.Option {...props}>
     <img src={props.data.flag} alt={props.data.label} style={{ width: 20,height: 14, marginRight: 8, verticalAlign: "middle" }} />
      {props.data.label}
    </components.Option>
  );
  const SingleValue = (props) => (
    <components.SingleValue {...props}>
      <img src={props.data.flag} alt={props.data.label} style={{ width: 20,height: 14, marginRight: 8, verticalAlign: "middle" }} />
      {props.data.label}
    </components.SingleValue>
  );
    //auto login
    useEffect(() => {
        //get token from localstorage
        const token= localStorage.getItem("token") ||  sessionStorage.getItem("token");
        if(token){
            window.location.href = "/dashboard";
        }
    },[]);


    const handleLogin = async(ev) => {
        ev.preventDefault();
        try{
            const response = await fetch("http://localhost:5000/login",{
                method:"POST",
                header: {
                    "content-Type":"application/json",
                },
                body:JSON.stringify({email,password})

        });
        const data = await response.json();
        if (data.success){
            if(rememberMe){
                localStorage.setItem("token", data.token);
             } else{
                    sessionStorage.setItem("token",data.token);
                }
                alert ("Login successful!");
                window.location.href = "/dashboard";//redirect after login
            }else{
                alert("Invalide email  or password");
            }
        }catch(err){
            console.error("Login error:",err);
        }

            
        };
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
        alert(t("forgot.codeSent"));
        setMode("reset"); // move to reset form
      } else {
        alert(t("forgot.emailNotFound"));
      }
    } catch (err) {
      console.error("Forgot password error:", err);
    }
  };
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
        alert(t("reset.success"));
        setMode("login");
      } else {
        alert(t("reset.error"));
      }
    } catch (err) {
      console.error("Reset error:", err);
    }
  };
        
         
     return (
        <div className="login-wrapper">
      <div className="lang-switch">
          <Select
          options={languageOptions}
          defaultValue={languageOptions.find((l) => l.value === i18n.language)}
          onChange={(selected) => i18n.changeLanguage(selected.value)}
          components={{ Option, SingleValue }}
          isSearchable={false}
          styles={{
            control: (base) => ({ ...base, 
        minHeight: 35,
        width: 110,
        fontSize: 0.9 + "rem",
        borderRadius: 6,
        borderColor: "#ccc",
        boxShadow: "none", }),
         singleValue: (base) => ({
        ...base,
        display: "flex",
        alignItems: "center",
      }),
            menu: (base) => ({ ...base,  width: 90,
        borderRadius: 6, }),
        option: (base) => ({
        ...base,
        display: "flex",
        alignItems: "center",
      }),
          }}
        />
      </div>
  

            <div className="login-left">
                <img src="logo.jpeg" alt="QuerMES Logo" className="logo-img"/>
                <h1 className="logo-text">
                    <span className="red-text">{t("logo.captionTop")}</span>
                    <br/>
                    <span className="red-text">{t("logo.captionBottom")}</span>
                </h1>
            </div>
            <div className="login-right">
            <AnimatePresence mode="wait">
          {mode === "login" && (
            <motion.div
              key="login"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.3 }}
              className="login-card"
            >
            {/* <div className="login-card"> */}
                <h2 className="login-title">{t("login.title")}</h2>
                <p className="mes-text">{t("login.subtitle")}</p>
                <form onSubmit={handleLogin} className="login-form">
                    <input type="email" placeholder={t("input.email")} value={email} onChange={(ev) => setEmail(ev.target.value)} required/>
                    <input type="password" placeholder={t("input.password")} value={password} onChange={(ev) => setPassword(ev.target.value)} required/>
                    <div className="login-options">
                        <label>
                            <input type="checkbox" checked = {rememberMe} onChange={ev => setRememberMe(ev.target.checked)} />{t("remember")}
                        </label>
                        <span className="forgot-link" onClick={ () => setMode("forgot") }> {t("forgot.title")}
                        </span>
                    </div>
                    <button type="submit" className="continue-btn">
                         {t("login.continue")}
                    </button>
                </form>
                </motion.div>
          )}
           {mode === "forgot" && (
            <motion.div
              key="forgot"
              className="login-card"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="login-title">{t("reset.title")}</h2>
              <p className="mes-text">{t("reset.subtitle")}</p>

              <form onSubmit={handleSendCode} className="login-form">
                <input
                  type="email"
                  placeholder={t("input.email")}
                  value={email}
                  onChange={(ev) => setEmail(ev.target.value)}
                  required
                />
                <button type="submit" className="continue-btn">
                  {t("forgot.sendCode")}
                </button>
              </form>

              <p className="back-link" onClick={() => setMode("login")}>
                ← {t("forgot.backToLogin")}
              </p>
            </motion.div>
          )}

          {mode === "reset" && (
            <motion.div
              key="reset"
              className="login-card"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="login-title">{t("reset.title")}</h2>
              <p className="mes-text">{t("reset.subtitle")}</p>

              <form onSubmit={handleReset} className="login-form">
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

              <p className="back-link" onClick={() => setMode("login")}>
                ← {t("reset.backToLogin")}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
            </div>
        </div>
        
    );
};
export default LoginPage;

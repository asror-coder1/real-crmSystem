import React, { useState } from "react";
import { Layout, Moon, Sun } from "lucide-react";
import { useNavigate } from "react-router-dom";
import styles from "./public.module.css";

function Public() {
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  return (
    <div className={`${styles.container} ${darkMode ? styles.dark : ""}`}>
      <header
        className={`${styles.header} ${darkMode ? styles.darkHeader : ""}`}
      >
        <div className={styles.nav}>
          <div className={styles.logo}>
            <div className={styles.logoBox}>
              <Layout size={22} />
            </div>
            <div className={styles.logoText}>
              CRM<span>System</span>
            </div>
          </div>

          <div className={styles.actions}>
            <button
              className={styles.themeBtn}
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              className={styles.loginBtn}
              onClick={() => navigate("/auth")}
            >
              Login
            </button>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.badge}>Yangi avlod CRM tizimi</div>

        <h1 className={styles.title}>
          O'quv markazini boshqarish <br />
          <span>Virtual Ekotizim</span>
        </h1>

        <p className={styles.subtitle}>
          O'quv markazingizdagi barcha jarayonlarni yagona tizim orqali
          boshqaring.
        </p>

        <div className={styles.preview}>Dashboard Preview</div>
      </main>
    </div>
  );
}

export default Public;

import styles from "./NotFound.module.css";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.badge}>CRM SYSTEM</div>

        <h1 className={styles.code}>404</h1>

        <h2 className={styles.title}>Page Not Found</h2>

        <p className={styles.description}>
          The page you are looking for might have been removed, renamed, or is
          temporarily unavailable.
        </p>

        <div className={styles.actions}>
          <Link to="/" className={styles.primaryBtn}>
            Go to Dashboard
          </Link>
          <button
            className={styles.secondaryBtn}
            onClick={() => window.history.back()}
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotFound;

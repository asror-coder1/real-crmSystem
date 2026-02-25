import styles from "./ShowError.module.css";

function ShowError({ children }) {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.icon}>⚠️</div>
        <div className={styles.title}>Something went wrong</div>
        <div className={styles.message}>{children}</div>
        <button
          className={styles.button}
          onClick={() => window.location.reload()}
        >
          Refresh Page
        </button>
      </div>
    </div>
  );
}

export default ShowError;
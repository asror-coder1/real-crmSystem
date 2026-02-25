import { Link, NavLink, Outlet } from "react-router-dom";
import styles from "./dashboard.module.css";

function Dashboard({ menuData }) {
  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>CRM SYSTEM</div>

        <ul className={styles.menu}>
          {menuData.map((el) => (
            <li key={el.path}>
              <NavLink
                to={el.path}
                className={({ isActive }) =>
                  isActive ? `${styles.link} ${styles.active}` : styles.link
                }
              >
                {el.title}
              </NavLink>
            </li>
          ))}
        </ul>
      </aside>

      <div className={styles.main}>
        <header className={styles.header}>
          <div className={styles.title}>Boshqaruv Paneli</div>

          <div className={styles.actions}>
            <button className={styles.button}>Umumiy E’lon</button>
            <div className={styles.avatar}></div>
          </div>
        </header>

        <main className={styles.content}>
          <div className={styles.card}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;

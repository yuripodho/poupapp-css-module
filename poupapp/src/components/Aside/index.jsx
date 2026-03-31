import styles from "./aside.module.css";
import logo from "../../assets/logo.svg";

export function Aside() {
  return (
    <aside className={styles.aside}>
      <img src={logo} />
      <footer className={styles.footer}>
        Project developed to study css module
      </footer>
    </aside>
  );
}

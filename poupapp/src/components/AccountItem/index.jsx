import { IconBank } from "../Icons";
import styles from "./accountitem.module.css";

const formatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function AccountItem({ item }) {
  return (
    <>
      <div className={styles.account}>
        <div className={styles.name}>
          <IconBank />
          <p>{item.name}</p>
        </div>
        <div className={styles.balance}>
          <p>Saldo</p>
          <p>{formatter.format(item.balance)}</p>
        </div>
      </div>
    </>
  );
}

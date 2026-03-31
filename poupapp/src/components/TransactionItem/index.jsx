import styles from "./transactionitem.module.css";

const formatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function TransactionItem({ item }) {
  const detailClassName = item.value >= 0 ? styles.income : styles.expense;

  return (
    <div className={styles.transaction}>
      <div className={[styles.details, detailClassName].join(" ")}>
        <p>{item.description}</p>
        <p>{formatter.format(item.value)}</p>
      </div>
      <div className={styles.date}>
        {new Date(item.date).toLocaleDateString("pt-BR")}
      </div>
    </div>
  );
}

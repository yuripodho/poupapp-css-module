import { Button } from "../Button";
import { IconWallet } from "../Icons";
import { AccountItem } from "../AccountItem";
import styles from "../Common/common.module.css";

export function Accounts() {
  const accounts = [
    { name: "Anybank", balance: 1200 },
    { name: "Bytebank", balance: 800 },
    { name: "Switch Bank", balance: 1800 },
  ];

  return (
    <>
      <ul className={styles.list}>
        {accounts.map((item, index) => {
          return (
            <li key={index}>
              <AccountItem item={item} />
            </li>
          );
        })}
      </ul>

      <div className={styles.actions}>
        <Button>
          <IconWallet /> Adicionar conta
        </Button>
      </div>
    </>
  );
}

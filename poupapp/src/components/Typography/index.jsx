import styles from "./typography.module.css";

const TAGS = {
  h1: "h1",
  h2: "h2",
  p: "p",
};

export function Typography({ children, variant }) {
  const Component = TAGS[variant];
  const classVariant = styles[variant];
  return <Component className={classVariant}>{children}</Component>;
}

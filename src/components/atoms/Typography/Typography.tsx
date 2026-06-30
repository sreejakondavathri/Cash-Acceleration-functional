import styles from "./Typography.module.css";

interface TypographyProps {
  children: React.ReactNode;
  variant?: "title" | "header" | "body" | "caption";
}

const Typography = ({
  children,
  variant = "body",
}: TypographyProps) => {
  return (
    <span className={styles[variant]}>
      {children}
    </span>
  );
};

export default Typography;
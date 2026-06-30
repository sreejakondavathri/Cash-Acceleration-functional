import Typography from "../../atoms/Typography/Typography";
import styles from "./EmptyState.module.css";

interface EmptyStateProps {
  message: string;
}

const EmptyState = ({ 
    message 
}: EmptyStateProps) => {
  return (
    <div className={styles.container}>
      <Typography variant="body">
        {message}
      </Typography>
    </div>
  );
};

export default EmptyState;
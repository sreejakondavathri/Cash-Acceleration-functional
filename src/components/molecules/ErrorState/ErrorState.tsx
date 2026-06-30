import Typography from "../../atoms/Typography/Typography";
import styles from "./ErrorState.module.css";

interface ErrorStateProps {
  message: string;
}

const ErrorState = ({ 
    message 
}: ErrorStateProps) => {
  return (
    <div className={styles.container}>
      <Typography variant="body">
        {message}
      </Typography>
    </div>
  );
};

export default ErrorState;
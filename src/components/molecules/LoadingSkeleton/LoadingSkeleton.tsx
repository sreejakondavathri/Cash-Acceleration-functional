import styles from "./LoadingSkeleton.module.css";

const LoadingSkeleton = () => {
  return (
    <div className={styles.container}>
      {[...Array(5)].map((_, index) => (
        <div className={styles.row} key={index} ></div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
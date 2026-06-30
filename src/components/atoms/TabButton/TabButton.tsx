import styles from "./TabButton.module.css";

interface TabButtonProps{
    label: string;
    active?: boolean;
    onClick?: () => void;
}

const TabButton = ({
    label,
    active = false,
    onClick
}:TabButtonProps) => {
    return (
        <button className={`${styles.tab} ${active ? styles.active : ""}`} onClick={onClick}>
            {label}
        </button>
    )
}

export default TabButton;
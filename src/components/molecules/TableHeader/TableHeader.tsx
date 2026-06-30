import Typography from "../../atoms/Typography/Typography";
import styles from "./TableHeader.module.css";

interface TableHeaderProps{
    columns: string[];
}

const TableHeader=({
    columns
}:TableHeaderProps) => {
    return (
        <div className={styles.header}>
            {columns.map((column) => (
                <Typography key={column} variant="header">
                    {column}
                </Typography>
            ))}
        </div>
    )
};

export default TableHeader;
import TabButton from "../../atoms/TabButton/TabButton";
import styles from "./Tabs.module.css";

interface TabsProps {
  activeTab: "contracts" | "cashKicks";
  onTabChange: (tab: "contracts" | "cashKicks") => void;
}

const Tabs = ({ activeTab, onTabChange }: TabsProps) => {
  return (
    <div className={styles.tabsContainer}>
      <TabButton
        label="My Contracts"
        active={activeTab === "contracts"}
        onClick={() => onTabChange("contracts")}
      />

      <TabButton
        label="My Cash Kicks"
        active={activeTab === "cashKicks"}
        onClick={() => onTabChange("cashKicks")}
      />
    </div>
  );
};

export default Tabs;
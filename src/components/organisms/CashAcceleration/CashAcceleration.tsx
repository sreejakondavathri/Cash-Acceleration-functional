import Typography from "../../atoms/Typography/Typography";
import Tabs from "../../molecules/Tabs/Tabs";
import TableHeader from "../../molecules/TableHeader/TableHeader";
import TableRow from "../../molecules/TableRow/TableRow";
import LoadingSkeleton from "../../molecules/LoadingSkeleton/LoadingSkeleton";
import EmptyState from "../../molecules/EmptyState/EmptyState";
import ErrorState from "../../molecules/ErrorState/ErrorState";

import styles from "./CashAcceleration.module.css";
import useCashAcceleration from "../../../hooks/useCashAcceleration";
import { FiInfo } from "react-icons/fi";

const CashAcceleration = () => {
  const {
    activeTab,
    setActiveTab,
    contracts,
    cashKicks,
    loading,
    error,
  } = useCashAcceleration();

  const contractColumns = [
    "Name",
    "Type",
    "Per payment",
    "Term length",
    "Payment amount",
  ];

  const cashKickColumns = [
    "Name",
    "Status",
    "Maturity",
    "Total Received",
    "Total Financed",
  ];

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <Typography variant="title">
        Cash acceleration
      </Typography>

      <FiInfo className={styles.infoIcon} />

      <Tabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {loading && <LoadingSkeleton />}

      {!loading && error && (
        <ErrorState message={error} />
      )}

      {!loading &&
        !error &&
        activeTab === "contracts" && (
          <>
            {contracts.length === 0 ? (
              <EmptyState message="No Contracts Found" />
            ) : (
              <div className={styles.table}>
                <TableHeader columns={contractColumns} />

                {contracts.map((contract) => (
                  <TableRow
                    key={contract.id}
                    values={[
                      contract.name,
                      contract.type,
                      contract.perPayment,
                      {
                        primary: contract.termLength,
                        secondary: contract.fee,
                      },
                      {
                        primary: contract.paymentAmount,
                        secondary: contract.financedAmount,
                      },
                    ]}
                  />
                ))}
              </div>
            )}
          </>
        )}

      {!loading &&
        !error &&
        activeTab === "cashKicks" && (
          <>
            {cashKicks.length === 0 ? (
              <EmptyState message="No Cash Kicks Found" />
            ) : (
              <div className={styles.table}>
                <TableHeader columns={cashKickColumns} />

                {cashKicks.map((cashKick) => (
                  <TableRow
                    key={cashKick.id}
                    showBadge
                    values={[
                      cashKick.name,
                      cashKick.status,
                      cashKick.maturity,
                      cashKick.totalReceived,
                      cashKick.totalFinanced,
                    ]}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CashAcceleration;
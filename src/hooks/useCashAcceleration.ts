import { useEffect, useState } from "react";
import {
  getContracts,
  getCashKicks,
} from "../services/cashAccelerationService";
import type {
  ActiveTab,
  CashKick,
  Contract,
} from "../types/cashAcceleration.types";

const useCashAcceleration = () => {
  const [activeTab, setActiveTab] =
    useState<ActiveTab>("contracts");

  const [contracts, setContracts] = useState<Contract[]>([]);
  const [cashKicks, setCashKicks] = useState<CashKick[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        const contractsData = await getContracts();
        const cashKicksData = await getCashKicks();

        setContracts(contractsData);
        setCashKicks(cashKicksData);

        setError("");
      } catch {
        setError("Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    void loadData();
  }, []);

  return {
    activeTab,
    setActiveTab,
    contracts,
    cashKicks,
    loading,
    error,
  };
};

export default useCashAcceleration;
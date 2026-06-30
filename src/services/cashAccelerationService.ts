import { contracts, cashKicks } from "../mocks/cashAccelerationMock";

export const getContracts = async () => {
  return new Promise<typeof contracts>((resolve) => {
    setTimeout(() => {
      resolve(contracts);
    }, 1000);
  });
  // throw new Error("API Error");
};

export const getCashKicks = async () => {
  return new Promise<typeof cashKicks>((resolve) => {
    setTimeout(() => {
      resolve(cashKicks);
    }, 1000);
  });
};
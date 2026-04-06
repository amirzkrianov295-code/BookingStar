import { createContext, useContext, useState, useEffect } from 'react';

const BalanceContext = createContext(null);
const BAL_KEY = 'bookingstar_balance';
const TXN_KEY = 'bookingstar_transactions';

export const BalanceProvider = ({ children }) => {
  const [balance, setBalance] = useState(() => {
    try { return Number(localStorage.getItem(BAL_KEY) ?? 50000); }
    catch { return 50000; }
  });
  const [transactions, setTransactions] = useState(() => {
    try { return JSON.parse(localStorage.getItem(TXN_KEY) || '[]'); }
    catch { return []; }
  });

  useEffect(() => { localStorage.setItem(BAL_KEY, balance); }, [balance]);
  useEffect(() => { localStorage.setItem(TXN_KEY, JSON.stringify(transactions)); }, [transactions]);

  const topUp = (amount) => {
    setBalance(b => b + amount);
    setTransactions(t => [{ id: Date.now(), type: 'topup', amount, label: 'Пополнение', date: new Date().toISOString() }, ...t]);
  };

  const deduct = (amount, label) => {
    if (balance < amount) return false;
    setBalance(b => b - amount);
    setTransactions(t => [{ id: Date.now(), type: 'deduct', amount, label: label || 'Оплата', date: new Date().toISOString() }, ...t]);
    return true;
  };

  return (
    <BalanceContext.Provider value={{ balance, transactions, topUp, deduct }}>
      {children}
    </BalanceContext.Provider>
  );
};

export const useBalance = () => useContext(BalanceContext);

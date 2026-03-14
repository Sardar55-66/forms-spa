import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type LoanParamsFormState = {
    amount: number;
    days: number;
    setAmount: (value: number) => void;
    setDays: (value: number) => void;
    reset: () => void;
};

export const useLoanParamsFormStore = create<LoanParamsFormState>()(
    persist(
        (set) => ({
            amount: 200,
            days: 10,
            setAmount: (value: number) => set({ amount: value }),
            setDays: (value: number) => set({ days: value }),
            reset: () => set({ amount: 200, days: 10 }),
        }),
        { name: 'loan-params-form', partialize: (s) => ({ amount: s.amount, days: s.days }) }
    )
);



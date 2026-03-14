import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type AddressFormState = {
    workplace: string;
    address: string;
    setWorkplace: (value: string) => void;
    setAddress: (value: string) => void;
    reset: () => void;
};

export const useAddressFormStore = create<AddressFormState>()(
    persist(
        (set) => ({
            workplace: '',
            address: '',
            setWorkplace: (value: string) => set({ workplace: value }),
            setAddress: (value: string) => set({ address: value }),
            reset: () => set({ workplace: '', address: '' }),
        }),
        { name: 'address-form', partialize: (s) => ({ workplace: s.workplace, address: s.address }) }
    )
);



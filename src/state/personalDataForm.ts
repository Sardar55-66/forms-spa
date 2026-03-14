import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type PersonalData = {
    phone: string;
    firstName: string;
    lastName: string;
    gender: string;
};

type PersonalDataFormState = PersonalData & {
    setPhone: (v: string) => void;
    setFirstName: (v: string) => void;
    setLastName: (v: string) => void;
    setGender: (v: string) => void;
};

export const usePersonalDataFormStore = create<PersonalDataFormState>()(
    persist(
        (set) => ({
            phone: '',
            firstName: '',
            lastName: '',
            gender: '',
            setPhone: (v: string) => set({ phone: v }),
            setFirstName: (v: string) => set({ firstName: v }),
            setLastName: (v: string) => set({ lastName: v }),
            setGender: (v: string) => set({ gender: v }),
        }),
        { name: 'personal-data-form', partialize: (s) => ({ phone: s.phone, firstName: s.firstName, lastName: s.lastName, gender: s.gender }) }
    )
);



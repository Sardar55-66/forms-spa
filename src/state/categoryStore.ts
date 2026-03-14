import { create } from 'zustand';
import { fetchCategories, type CategorySlug } from '../api/categories';

type CategoryState = {
    categories: CategorySlug[];
    isLoading: boolean;
    error: string | null;
    loadCategories: () => Promise<void>;
};

export const useCategoryStore = create<CategoryState>((set, get) => ({
    categories: [],
    isLoading: false,
    error: null,
    async loadCategories() {
        const state = get();
        if (state.categories.length > 0 || state.isLoading) return;
        set({ isLoading: true, error: null });
        try {
          const data = await fetchCategories();
          set({ categories: data, isLoading: false });
        } catch (e) {
          const message = e instanceof Error ? e.message : 'Unknown error';
          set({ error: message, isLoading: false });
        }
      }      
}));



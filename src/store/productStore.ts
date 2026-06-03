import { create } from 'zustand';
import { Product } from '../types/product.types';

interface ProductStoreState {
    products: Product[];
    loading: boolean;
    error: string | null;
    setProducts: (products: Product[]) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
}

const useProductStore = create<ProductStoreState>((set) => ({
    products: [],
    loading: false,
    error: null,
    setProducts: (products) => set({ products }),
    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),
}));

export default useProductStore;

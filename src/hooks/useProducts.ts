import { useEffect } from 'react';
import useProductStore from '../store/productStore';
import { subscribeToProducts } from '../services/productService';

const useProducts = () => {
    const { products, loading, setProducts, setLoading } = useProductStore();

    useEffect(() => {
        setLoading(true);
        const unsubscribe = subscribeToProducts((productsList) => {
            setProducts(productsList);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [setProducts, setLoading]);

    return {
        products,
        loading,
    };
};

export default useProducts;

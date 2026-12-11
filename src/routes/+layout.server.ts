import { fetchProducts } from '$lib/server/db';
import { products as staticProducts } from '$lib/data/products';

export const load = async () => {
  try {
    const products = await fetchProducts();
    return { products };
  } catch {
    // Fallback para dados estáticos se o Supabase estiver indisponível
    return { products: staticProducts };
  }
};

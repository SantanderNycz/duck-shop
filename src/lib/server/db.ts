import { createClient } from '@supabase/supabase-js';
import { env } from '$env/dynamic/private';
import type { Product } from '$lib/types';

export async function fetchProducts(): Promise<Product[]> {
  const { SUPABASE_URL, SUPABASE_ANON_KEY } = env;

  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || SUPABASE_URL.includes('placeholder')) {
    throw new Error('Supabase not configured');
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('id');

  if (error) {
    console.error('[db] Supabase error:', error.message);
    throw error;
  }

  return (data ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    description: row.description,
    price: Number(row.price),
    image: row.image,
    category: row.category,
    inStock: row.in_stock,
    ...(row.emoji != null && { emoji: row.emoji }),
    ...(row.placeholder_bg != null && { placeholderBg: row.placeholder_bg }),
    ...(row.is_new != null && { isNew: row.is_new }),
    ...(row.image_position != null && { imagePosition: row.image_position }),
  }));
}

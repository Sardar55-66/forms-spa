export type CategorySlug = string;

// Обертка над API DummyJSON: Get products category list
// https://dummyjson.com/docs/products#products-category_list
// Выбор fetch: встроенный в браузер, не добавляет зависимости.
export async function fetchCategories(): Promise<CategorySlug[]> {
    const response = await fetch('https://dummyjson.com/products/category-list');
    if (!response.ok) {
        throw new Error(`Failed to load categories: ${response.status}`);
    }
    const raw = await response.json();
    const normalized = (Array.isArray(raw) ? raw : []).map((item) =>
        typeof item === 'string' ? item : String(item)
    );
    return Array.from(new Set(normalized.filter((s) => !!s)));
}



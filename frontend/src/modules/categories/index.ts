export const categoriesModule = {
  id: 'categories',
  name: 'Categories & Subcategories',
  queryKeys: {
    all: ['categories'] as const,
    detail: (id: string) => ['categories', id] as const,
  },
} as const;

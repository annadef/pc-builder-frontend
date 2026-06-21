/**
 * Client HTTP per categorie StackPC e schemi attributi dinamici per tipo componente.
 * Usato dal catalogo, dall'admin categorie e dai form componenti con campi per slug.
 */
import type { Category, CategoryInput } from '@/features/categories/categories.type'
import type {
  AttributeSchemasResponse,
} from '@/features/categories/categories.attribute-schema.type'
import { http } from '@/lib/http'

export class CategoriesService {
  static async list() {
    return http.get<Category[]>('/categories')
  }

  static async attributeSchemas() {
    return http.get<AttributeSchemasResponse>('/categories/attribute-schemas')
  }

  static async create(data: CategoryInput) {
    return http.post<Category>('/categories', data)
  }

  static async update(id: number, data: Partial<CategoryInput>) {
    return http.put<Category>(`/categories/${id}`, data)
  }

  static async remove(id: number) {
    return http.delete(`/categories/${id}`)
  }
}

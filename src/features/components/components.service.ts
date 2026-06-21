/**
 * Client HTTP per il catalogo componenti StackPC: lista paginata, CRUD admin e compatibilità build.
 * Espone le chiamate REST usate da React Query nel configuratore e nel pannello admin.
 */
import type {
  CompatibleComponentsResponse,
  Component,
  ComponentListParams,
  ComponentWriteBody,
} from '@/features/components/components.type'
import { http, type LaravelPaginatedResponse } from '@/lib/http'

export class ComponentsService {
  static async list(params?: ComponentListParams) {
    return http.get<LaravelPaginatedResponse<Component>>('/components', { params })
  }

  static async compatible(buildId: number, categorySlug: string) {
    return http.get<CompatibleComponentsResponse>('/components/compatible', {
      params: {
        build_id: buildId,
        category_slug: categorySlug,
      },
    })
  }

  static async create(body: ComponentWriteBody) {
    return http.post<Component>('/components', body)
  }

  static async update(id: number, body: Partial<ComponentWriteBody>) {
    return http.put<Component>(`/components/${id}`, body)
  }

  static async remove(id: number) {
    return http.delete(`/components/${id}`)
  }
}

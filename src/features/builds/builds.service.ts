/**
 * Client HTTP per le configurazioni StackPC: lista, dettaglio, preview, CRUD e confronto.
 * Punto di accesso REST usato dalle mutation e query React Query dell'editor build.
 */
import type {
  Build,
  BuildPreviewBody,
  BuildPreviewResponse,
  BuildUpdateBody,
  BuildWriteBody,
  CompareBuildsBody,
  CompareBuildsResponse,
} from '@/features/builds/builds.type'
import { http } from '@/lib/http'

export class BuildsService {
  static async list() {
    return http.get<Build[]>('/builds')
  }

  static async find(id: number) {
    return http.get<Build>(`/builds/${id}`)
  }

  static async create(body: BuildWriteBody) {
    return http.post<Build>('/builds', body)
  }

  static async update(id: number, body: BuildUpdateBody) {
    return http.put<Build>(`/builds/${id}`, body)
  }

  static async remove(id: number) {
    return http.delete(`/builds/${id}`)
  }

  static async compare(body: CompareBuildsBody) {
    return http.post<CompareBuildsResponse>('/builds/compare', body)
  }

  static async preview(body: BuildPreviewBody) {
    return http.post<BuildPreviewResponse>('/builds/preview', body)
  }
}

/**
 * Vista arricchita delle categorie StackPC per l'editor build: icone, colori e etichette UI.
 * Trasforma i record API Category in BuildCategoryView usati dal configuratore visuale.
 */
import type { Category } from '@/features/categories/categories.type'
import {
  BoxIcon,
  CpuIcon,
  FanIcon,
  HardDriveIcon,
  MemoryStickIcon,
  MonitorIcon,
  PlugIcon,
  WindIcon,
  type LucideIcon,
} from 'lucide-react'

type CategoryTheme = {
  colorClass: string
  studClass: string
  Icon: LucideIcon
}

export type BuildCategoryView = {
  id: number
  slug: string
  name: string
  shortLabel: string
  maxQuantity: number
  quantityLabel: string | null
  colorClass: string
  studClass: string
  Icon: LucideIcon
}

const CATEGORY_THEME: Record<string, CategoryTheme> = {
  cpu: {
    colorClass: 'bg-brick-cpu',
    studClass: 'bg-brick-cpu-stud',
    Icon: CpuIcon,
  },
  gpu: {
    colorClass: 'bg-brick-gpu',
    studClass: 'bg-brick-gpu-stud',
    Icon: FanIcon,
  },
  ram: {
    colorClass: 'bg-brick-ram',
    studClass: 'bg-brick-ram-stud',
    Icon: MemoryStickIcon,
  },
  storage: {
    colorClass: 'bg-brick-storage',
    studClass: 'bg-brick-storage-stud',
    Icon: HardDriveIcon,
  },
  motherboard: {
    colorClass: 'bg-brick-motherboard',
    studClass: 'bg-brick-motherboard-stud',
    Icon: MonitorIcon,
  },
  case: {
    colorClass: 'bg-brick-case',
    studClass: 'bg-brick-case-stud',
    Icon: BoxIcon,
  },
  psu: {
    colorClass: 'bg-brick-psu',
    studClass: 'bg-brick-psu-stud',
    Icon: PlugIcon,
  },
  cooling: {
    colorClass: 'bg-brick-cooling',
    studClass: 'bg-brick-cooling-stud',
    Icon: WindIcon,
  },
}

const DEFAULT_THEME: CategoryTheme = {
  colorClass: 'bg-brick-empty',
  studClass: 'bg-muted',
  Icon: BoxIcon,
}

export function getCategoryTheme(slug: string): CategoryTheme {
  return CATEGORY_THEME[slug] ?? DEFAULT_THEME
}

function enrichCategory(category: Category): BuildCategoryView {
  const theme = getCategoryTheme(category.slug)

  return {
    id: category.id,
    slug: category.slug,
    name: category.name,
    shortLabel: category.short_label ?? category.slug.toUpperCase(),
    maxQuantity: category.max_quantity,
    quantityLabel: category.quantity_label,
    ...theme,
  }
}

export function enrichCategories(categories: Category[]): BuildCategoryView[] {
  return categories.map(enrichCategory)
}

/**
 * Configurazione navigazione principale e admin StackPC con voci, icone e regole di visibilità.
 * Filtra le voci per autenticazione/admin e adatta la rail laterale al contesto build o admin.
 */
import {
  ArrowLeftIcon,
  GitCompareArrowsIcon,
  HomeIcon,
  LayoutGridIcon,
  MonitorIcon,
  PackageIcon,
  ShieldIcon,
  ShapesIcon,
  type LucideIcon,
} from 'lucide-react'

import { shellNavActiveAdminClass } from '@/components/layout/shell-styles'

export type AppNavItem = {
  to: string
  label: string
  icon: LucideIcon
  match: (pathname: string) => boolean
  requiresAuth?: boolean
  requiresAdmin?: boolean
  activeClass?: string
}

const appNavItems: AppNavItem[] = [
  {
    to: '/',
    label: 'Home',
    icon: HomeIcon,
    match: (pathname) => pathname === '/',
  },
  {
    to: '/catalog',
    label: 'Catalogo',
    icon: LayoutGridIcon,
    match: (pathname) => pathname === '/catalog',
  },
  {
    to: '/builds',
    label: 'Configurazioni',
    icon: MonitorIcon,
    match: (pathname) =>
      pathname === '/builds' ||
      pathname === '/builds/new' ||
      /^\/builds\/\d+/.test(pathname),
    requiresAuth: true,
  },
  {
    to: '/builds/compare',
    label: 'Confronta',
    icon: GitCompareArrowsIcon,
    match: (pathname) => pathname === '/builds/compare',
    requiresAuth: true,
  },
  {
    to: '/admin/components',
    label: 'Admin',
    icon: ShieldIcon,
    match: (pathname) => pathname.startsWith('/admin'),
    requiresAuth: true,
    requiresAdmin: true,
  },
]

const adminSubNavItems: AppNavItem[] = [
  {
    to: '/admin/components',
    label: 'Componenti',
    icon: PackageIcon,
    match: (pathname) => pathname.startsWith('/admin/components'),
    activeClass: shellNavActiveAdminClass,
  },
  {
    to: '/admin/categories',
    label: 'Categorie',
    icon: ShapesIcon,
    match: (pathname) => pathname.startsWith('/admin/categories'),
    activeClass: shellNavActiveAdminClass,
  },
]

const backToAppNavItem: AppNavItem = {
  to: '/builds',
  label: "Torna all'app",
  icon: ArrowLeftIcon,
  match: () => false,
}

export const backToBuildsNavItem: AppNavItem = {
  to: '/builds',
  label: 'Torna alle configurazioni',
  icon: ArrowLeftIcon,
  match: () => false,
}

export function isBuildEditorPath(pathname: string): boolean {
  return pathname === '/builds/new' || /^\/builds\/\d+/.test(pathname)
}

function getVisibleAppNavItems(isAuthenticated: boolean, isAdmin: boolean): AppNavItem[] {
  return appNavItems.filter((item) => {
    if (item.requiresAdmin && !isAdmin) return false
    if (item.requiresAuth && !isAuthenticated) return false
    return true
  })
}

export function getAppRailItems(
  pathname: string,
  isAuthenticated: boolean,
  isAdmin: boolean,
): AppNavItem[] {
  if (pathname.startsWith('/admin')) {
    return [backToAppNavItem, ...adminSubNavItems]
  }

  return getVisibleAppNavItems(isAuthenticated, isAdmin)
}

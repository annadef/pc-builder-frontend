import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import { QueryClientProvider } from '@tanstack/react-query'

import { queryClient } from '@/lib/query-client'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ConfirmDialogProvider } from '@/components/confirm/confirm-dialog-provider'
import { ThemeProvider } from '@/components/theme/theme-provider'
import AppShellLayout from '@/layouts/app-shell-layout'
import { RootLayout } from '@/layouts/root-layout'
import AdminCategoriesPage from '@/pages/admin/categories-page'
import AdminComponentsPage from '@/pages/admin/components-page'
import DashboardPage from '@/pages/dashboard-page'
import CatalogPage from '@/pages/catalog-page'
import LoginPage from '@/pages/login-page'
import NotFoundPage from '@/pages/not-found-page'
import BuildEditorPage from '@/pages/private/build-editor-page'
import BuildsPage from '@/pages/private/builds-page'
import ComparePage from '@/pages/private/compare-page'
import RegisterPage from '@/pages/register-page'
import './index.css'

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <AppShellLayout mode="public" />,
        children: [
          {
            index: true,
            element: <DashboardPage />,
          },
          {
            path: 'catalog',
            element: <CatalogPage />,
          },
        ],
      },
      {
        path: '/builds',
        element: <AppShellLayout mode="private" />,
        children: [
          {
            index: true,
            element: <BuildsPage />,
          },
          {
            path: 'compare',
            element: <ComparePage />,
          },
          {
            path: 'new',
            element: <BuildEditorPage />,
          },
          {
            path: ':buildId',
            element: <BuildEditorPage />,
          },
        ],
      },
      {
        path: '/admin',
        element: <AppShellLayout mode="admin" />,
        children: [
          {
            index: true,
            element: <Navigate to="components" replace />,
          },
          {
            path: 'components',
            element: <AdminComponentsPage />,
          },
          {
            path: 'categories',
            element: <AdminCategoriesPage />,
          },
        ],
      },
      {
        path: '/',
        element: <AppShellLayout mode="auth" />,
        children: [
          {
            path: 'login',
            element: <LoginPage />,
          },
          {
            path: 'register',
            element: <RegisterPage />,
          },
        ],
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="system" storageKey="pc-builder-theme">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <ConfirmDialogProvider>
            <RouterProvider router={router} />
          </ConfirmDialogProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  </StrictMode>,
)

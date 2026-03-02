import { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { ProductPage } from '@/components/ProductPage'
import { DataShapePage } from '@/components/DataShapePage'
import { DesignPage } from '@/components/DesignPage'
import { SectionsPage } from '@/components/SectionsPage'
import { SectionPage } from '@/components/SectionPage'
import { ScreenDesignPage, ScreenDesignFullscreen } from '@/components/ScreenDesignPage'
import { ShellDesignPage, ShellDesignFullscreen } from '@/components/ShellDesignPage'
import { ExportPage } from '@/components/ExportPage'
import { ProductAppLayout } from '@/components/ProductAppLayout'

/* ─── Lazy-loaded product section pages ─── */

const MainDashboard = lazy(() => import('@/sections/dashboard/MainDashboardView'))
const AdminDashboard = lazy(() => import('@/sections/dashboard/AdminDashboardView'))
const PipelineView = lazy(() => import('@/sections/pipeline-and-startup-management/PipelineView'))
const StartupView = lazy(() => import('@/sections/startup-view-page/StartupView'))
const ThesesView = lazy(() => import('@/sections/investment-theses-and-roles/ThesesView'))
const ScoutView = lazy(() => import('@/sections/scout-programme/ScoutView'))
const ProgramView = lazy(() => import('@/sections/program-management/ProgramView'))
const ContactsView = lazy(() => import('@/sections/contacts/ContactsView'))

/* ─── Suspense wrapper ─── */

function Lazy({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center h-full">
          <p className="text-sm text-stone-400">Loading...</p>
        </div>
      }
    >
      {children}
    </Suspense>
  )
}

/* ─── Placeholder for sections without screen designs ─── */

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex-1 flex items-center justify-center h-full">
      <div className="text-center">
        <p className="text-sm font-medium text-stone-500 dark:text-stone-400">{title}</p>
        <p className="text-xs text-stone-400 dark:text-stone-500 mt-1">Screen design not yet created</p>
      </div>
    </div>
  )
}

export const router = createBrowserRouter([
  /* ─── Design OS planning routes ─── */
  {
    path: '/',
    element: <ProductPage />,
  },
  {
    path: '/data-shape',
    element: <DataShapePage />,
  },
  {
    path: '/design',
    element: <DesignPage />,
  },
  {
    path: '/sections',
    element: <SectionsPage />,
  },
  {
    path: '/sections/:sectionId',
    element: <SectionPage />,
  },
  {
    path: '/sections/:sectionId/screen-designs/:screenDesignName',
    element: <ScreenDesignPage />,
  },
  {
    path: '/sections/:sectionId/screen-designs/:screenDesignName/fullscreen',
    element: <ScreenDesignFullscreen />,
  },
  {
    path: '/shell/design',
    element: <ShellDesignPage />,
  },
  {
    path: '/shell/design/fullscreen',
    element: <ShellDesignFullscreen />,
  },
  {
    path: '/export',
    element: <ExportPage />,
  },

  /* ─── Product app routes (with AppShell navigation) ─── */
  {
    element: <ProductAppLayout />,
    children: [
      { path: '/dashboard', element: <Lazy><MainDashboard /></Lazy> },
      { path: '/dashboard/admin', element: <Lazy><AdminDashboard /></Lazy> },
      { path: '/pipeline', element: <Lazy><PipelineView /></Lazy> },
      { path: '/startups', element: <Lazy><StartupView /></Lazy> },
      { path: '/theses', element: <Lazy><ThesesView /></Lazy> },
      { path: '/scouts', element: <Lazy><ScoutView /></Lazy> },
      { path: '/programs', element: <Lazy><ProgramView /></Lazy> },
      { path: '/contacts', element: <Lazy><ContactsView /></Lazy> },
      { path: '/my-submissions', element: <PlaceholderPage title="My Submissions" /> },
      { path: '/wallet', element: <PlaceholderPage title="Wallet" /> },
      { path: '/rewards', element: <PlaceholderPage title="Rewards" /> },
      { path: '/my-assignments', element: <PlaceholderPage title="My Assignments" /> },
      { path: '/admin', element: <PlaceholderPage title="Admin Panel" /> },
      { path: '/settings', element: <PlaceholderPage title="Settings" /> },
      { path: '/help', element: <PlaceholderPage title="Help" /> },
    ],
  },

  /* ─── Catch-all redirect ─── */
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
])

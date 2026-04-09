import Layout from "@/components/layout/Layout";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const HomePage = lazy(() => import("@/pages/HomePage"));
const ExplorePage = lazy(() => import("@/pages/ExplorePage"));
const CreatorProfilePage = lazy(() => import("@/pages/CreatorProfilePage"));
const ProgramDetailPage = lazy(() => import("@/pages/ProgramDetailPage"));
const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const SignInPage = lazy(() => import("@/pages/SignInPage"));
const SignUpPage = lazy(() => import("@/pages/SignUpPage"));

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      <p className="text-muted-foreground font-body text-sm">Loading...</p>
    </div>
  </div>
);

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </Layout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <HomePage />
    </Suspense>
  ),
});

const exploreRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/explore",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ExplorePage />
    </Suspense>
  ),
});

const creatorProfileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/creator/$creatorId",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <CreatorProfilePage />
    </Suspense>
  ),
});

const programDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/program/$programId",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ProgramDetailPage />
    </Suspense>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <DashboardPage />
    </Suspense>
  ),
});

const signInRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/signin",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SignInPage />
    </Suspense>
  ),
});

const signUpRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/signup",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SignUpPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  exploreRoute,
  creatorProfileRoute,
  programDetailRoute,
  dashboardRoute,
  signInRoute,
  signUpRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}

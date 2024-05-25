import { useRoutes, Navigate } from 'react-router-dom';
import { lazy } from 'react';
import DashboardLayout from 'components/layout/dashboard-layout/DashboardLayout';
import DashboardLayoutWithBlendMode from 'components/layout/DashboardLayoutWithBlendMode';
import useAuth from 'hooks/helpers/useAuth';

// NOTE monitoring pages
const DashboardPage = lazy(() => import('pages/monitoring/dashboard/DashboardPage'));
const ProblemsPage = lazy(() => import('pages/monitoring/problems/ProblemsPage'));
const HostsPage = lazy(() => import('pages/monitoring/hosts/HostsPage'));
const DiscoveryRulePage = lazy(
  () => import('pages/monitoring/discovery/discovery-rule/DiscoveryRulePage')
);

// NOTE login page
const LoginPage = lazy(() => import('pages/login/LoginPage'));

// NOTE not found page
const NotFoundPage = lazy(() => import('pages/not-found/NotFoundPage'));

// NOTE Private route
const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuth = useAuth();

  if (!isAuth) {
    return <Navigate to="/login" />;
  }

  return <>{children}</>;
};

function Router() {
  const routes = [
    {
      path: '/',
      element: <Navigate to="/monitoring/dashboard" />
    },
    {
      path: '/login',
      element: <LoginPage />
    },
    {
      path: '/monitoring',
      element: (
        <PrivateRoute>
          <DashboardLayout />
        </PrivateRoute>
      ),
      children: [
        {
          path: 'dashboard',
          element: <DashboardPage />
        },
        {
          path: 'problems',
          element: <ProblemsPage />
        },
        {
          path: 'hosts',
          element: <HostsPage />
        },
        {
          path: 'discovery',
          element: <DashboardLayoutWithBlendMode />,
          children: [
            {
              path: 'discovery-rule',
              element: <DiscoveryRulePage />
            }
          ]
        },
        {
          path: '*',
          element: <NotFoundPage />
        }
      ]
    },
    {
      path: '*',
      element: (
        <DashboardLayout>
          <NotFoundPage />
        </DashboardLayout>
      )
    }
  ];

  return useRoutes(routes);
}

export default Router;

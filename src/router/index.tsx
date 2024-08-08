import DashboardLayout from 'components/layout/DashboardLayout';
import PageSpinner from 'components/page-spinner/PageSpinner';
import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import IsAuth from 'services/auth/IsAuth';
import IsGuest from 'services/auth/IsGuest';

// Monitoring pages
const DashboardPage = lazy(() => import('pages/monitoring/dashboard/DashboardPage'));
const ProblemsPage = lazy(() => import('pages/monitoring/problems/ProblemsPage'));
const LatestDataPage = lazy(() => import('pages/monitoring/latest-data/LatestDataPage'));
const MapsPage = lazy(() => import('pages/monitoring/maps/MapsPage'));

// Host pages
const HostsPage = lazy(() => import('pages/monitoring/hosts/HostsPage'));
const CreateHostPage = lazy(() => import('pages/monitoring/hosts/create/CreateHostPage'));
const UpdateHostPage = lazy(() => import('pages/monitoring/hosts/update/UpdateHostPage'));

const DiscoveryRulePage = lazy(
  () => import('pages/monitoring/discovery/discovery-rule/DiscoveryRulePage')
);

// Administration pages
const GuiPage = lazy(() => import('pages/administration/general/gui/GuiPage'));
const TriggerDisplayingOptionsPage = lazy(
  () =>
    import('pages/administration/general/trigger-displaying-options/TriggerDisplayingOptionsPage')
);
const HouseKeepingPage = lazy(
  () => import('pages/administration/general/housekeeping/HouseKeepingPage')
);
const OtherConfigurationParametersPage = lazy(
  () =>
    import(
      'pages/administration/general/other-configuration-parameters/OtherConfigurationParametersPage'
    )
);
const MacrosPage = lazy(() => import('pages/administration/general/macros/MacrosPage'));
const ImagesPage = lazy(() => import('pages/administration/general/images/ImagesPage'));

// Login page
const LoginPage = lazy(() => import('pages/login/LoginPage'));

const ComponentsPage = lazy(() => import('pages/ComponentsPage'));

// Not found page
const NotFoundPage = lazy(() => import('pages/not-found/NotFoundPage'));

const Router = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageSpinner />}>
        <IsAuth>
          <Routes>
            <Route path={'/'} element={<DashboardLayout />}>
              <Route path={'monitoring'}>
                <Route index element={<Navigate to="/monitoring/dashboard" replace />} />
                <Route path={'dashboard'} index element={<DashboardPage />} />
                <Route path={'problems'} element={<ProblemsPage />} />
                <Route path={'latest-data'} element={<LatestDataPage />} />
                <Route path={'maps'} element={<MapsPage />} />
                <Route path="hosts">
                  <Route index element={<HostsPage />} />
                  {/* <Route path={`:id`} element={<HostDetailPage />} /> */}
                  <Route path={`create`} element={<CreateHostPage />} />
                  <Route path={`update/:id/`} element={<UpdateHostPage />} />
                </Route>
              </Route>

              <Route path={'administration'}>
                <Route index element={<Navigate to="/administration/general" replace />} />

                <Route path={'general'}>
                  <Route index element={<Navigate to="/administration/general/gui" replace />} />
                  <Route path={'gui'} index element={<GuiPage />} />
                  <Route path={'housekeeping-and-audit-log'} index element={<HouseKeepingPage />} />
                  <Route
                    path={'trigger-displaying-options'}
                    index
                    element={<TriggerDisplayingOptionsPage />}
                  />
                  <Route
                    path={'other-configuration-parameters'}
                    index
                    element={<OtherConfigurationParametersPage />}
                  />
                  <Route path={'images'} index element={<ImagesPage />} />
                  <Route path={'macros'} index element={<MacrosPage />} />
                </Route>

                <Route path={'dashboard'} index element={<DashboardPage />} />
                <Route path={'problems'} element={<ProblemsPage />} />
              </Route>

              <Route path={'/'} element={<Navigate to={'/monitoring'} replace />} />
              <Route path={'*'} element={<NotFoundPage />} />
            </Route>
          </Routes>
        </IsAuth>

        <IsGuest>
          <Routes>
            <Route path={'/auth'}>
              <Route index path={'login'} element={<LoginPage />} />
            </Route>
            <Route path={'*'} element={<Navigate to={'/auth/login'} replace />} />
          </Routes>
        </IsGuest>
      </Suspense>
    </BrowserRouter>
  );
};

export default Router;

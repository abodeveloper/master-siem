import DashboardLayout from 'components/layout/DashboardLayout';
import PageSpinner from 'components/page-spinner/PageSpinner';
import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import IsAuth from 'services/auth/IsAuth';
import IsGuest from 'services/auth/IsGuest';

// MONITORING pages
const DashboardPage = lazy(() => import('pages/monitoring/dashboard/DashboardPage'));
const CustomDashboardPage = lazy(
  () => import('pages/monitoring/custom-dashboard/CustomDashboardPage')
);
const CreateCustomDashboardPage = lazy(
  () => import('pages/monitoring/custom-dashboard/create/CreateCustomDashboardPage')
);
const UpdateCustomDashboardPage = lazy(
  () => import('pages/monitoring/custom-dashboard/update/UpdateCustomDashboardPage')
);
const DashboardDetailPage = lazy(
  () => import('pages/monitoring/custom-dashboard/detail/DashboardDetailPage')
);
const ProblemsPage = lazy(() => import('pages/monitoring/problems/ProblemsPage'));
const ProblemDetailsPage = lazy(() => import('pages/monitoring/problems/ProblemDetailsPage'));
const LatestDataPage = lazy(() => import('pages/monitoring/latest-data/LatestDataPage'));
const ItemValuesPage = lazy(() => import('pages/monitoring/latest-data/detail/ItemValuesPage'));
const ItemHistoryPage = lazy(() => import('pages/monitoring/latest-data/detail/ItemHistoryPage'));

const MapsPage = lazy(() => import('pages/monitoring/maps/MapsPage'));
const CreateMapPage = lazy(() => import('pages/monitoring/maps/create/CreateMapPage'));
const UpdateMapPage = lazy(() => import('pages/monitoring/maps/update/UpdateMapPage'));
const MapConstructorPage = lazy(() => import('pages/monitoring/maps/detail/MapConstructorPage'));
const MapProblemsPage = lazy(() => import('pages/monitoring/maps/detail/MapProblemsPage'));
const UpdateMapTopologyPage = lazy(
  () => import('pages/monitoring/maps/update/UpdateMapTopologyPage')
);

const VulnersPage = lazy(() => import('pages/monitoring/vulners/dashboard/VulnersPage'));
const CvesPage = lazy(() => import('pages/monitoring/vulners/cves/CvesPage'));
const CveDetailPage = lazy(() => import('pages/monitoring/vulners/cves/CveDetailPage'));
const ListOfHostsPage = lazy(
  () => import('pages/monitoring/vulners/list-of-hosts/ListOfHostsPage')
);
const VulnerHostsDetailPage = lazy(
  () => import('pages/monitoring/vulners/list-of-hosts/VulnerHostDetailPage')
);

// Host pages
const HostsPage = lazy(() => import('pages/monitoring/hosts/HostsPage'));
const CreateHostPage = lazy(() => import('pages/monitoring/hosts/create/CreateHostPage'));
const UpdateHostPage = lazy(() => import('pages/monitoring/hosts/update/UpdateHostPage'));
const HostGraphsPage = lazy(() => import('pages/monitoring/hosts/detail/HostGraphsPage'));
const HostDashboardPage = lazy(() => import('pages/monitoring/hosts/detail/HostDashboardPage'));
const MonitoringHostWebScenariosPage = lazy(
  () => import('pages/monitoring/hosts/detail/web-scenarios/HostWebScenariosPage')
);
const MonitoringHostWebScenarioDetailPage = lazy(
  () => import('pages/monitoring/hosts/detail/web-scenarios/detail/WebScenarioDetailPage')
);

const DiscoveryPage = lazy(() => import('pages/monitoring/discovery/DiscoveryPage'));

// INVENTORY pages

const OverviewPage = lazy(() => import('pages/inventory/overview/OverviewPage'));
const HostInventoryPage = lazy(() => import('pages/inventory/hosts/HostInventoryPage'));
const HostInventoryDetailPage = lazy(
  () => import('pages/inventory/hosts/detail/HostInventoryDetailPage')
);

// REPORTS pages

const SystemInformationPage = lazy(
  () => import('pages/reports/system-information/SystemInformationPage')
);
const ScheduledReportsPage = lazy(
  () => import('pages/reports/scheduled-reports/ScheduledReportsPage')
);
const CreateScheduledReportPage = lazy(
  () => import('pages/reports/scheduled-reports/create/CreateScheduledReportPage')
);
const UpdateScheduledReportPage = lazy(
  () => import('pages/reports/scheduled-reports/update/UpdateScheduledReportPage')
);
const AvailabilityReportPage = lazy(
  () => import('pages/reports/availability-report/AvailabilityReportPage')
);
const AvailabilityReportGraphPage = lazy(
  () => import('pages/reports/availability-report/detail/AvailabilityReportGraphPage')
);
const TriggersTop100Page = lazy(() => import('pages/reports/triggers-top-100/TriggersTop100Page'));
const AuditPage = lazy(() => import('pages/reports/audit/AuditPage'));
const ActionLogPage = lazy(() => import('pages/reports/action-log/ActionLogPage'));

const TopologyPage = lazy(() => import('pages/reports/topology/TopologyPage'));
const CreateTopologyPage = lazy(() => import('pages/reports/topology/create/CreateTopologyPage'));
const UpdateTopologyPage = lazy(() => import('pages/reports/topology/update/UpdateTopologyPage'));
const TopologyDetailPage = lazy(() => import('pages/reports/topology/detail/TopologyDetailPage'));

const CriticalIncidentsPage = lazy(() => import('pages/reports/critical-incident/ProblemsPage'));
const TopRiskHostsPage = lazy(() => import('pages/reports/top-risk-hosts/TopRiskHostsPage'));
const RiskHeatPage = lazy(() => import('pages/reports/risk-heat/RiskHeatPage'));
const CapacityAndPerformanceForecast = lazy(
  () => import('pages/reports/capacity-and-performance-forecast/CapacityAndPerformanceForecastPage')
);
const ExecutiveSummaryPage = lazy(
  () => import('pages/reports/executive-summary/ExecutiveSummaryPage')
);

// CONFIGURATION pages

// Host groups pages
const HostGroupsPage = lazy(() => import('pages/configuration/host-groups/HostGroupsPage'));
const CreateHostGroupsPage = lazy(
  () => import('pages/configuration/host-groups/create/CreateHostGroupsPage')
);
const UpdateHostGroupPage = lazy(
  () => import('pages/configuration/host-groups/update/UpdateHostGroupPage')
);

// Templates pages
const TemplatesPage = lazy(() => import('pages/configuration/templates/TemplatesPage'));
const CreateTemplatePage = lazy(
  () => import('pages/configuration/templates/create/CreateTemplatePage')
);
const UpdateTemplatePage = lazy(
  () => import('pages/configuration/templates/update/UpdateTemplatePage')
);
const TemplateItemsPage = lazy(
  () => import('pages/configuration/templates/template-detail/items/TemplateItemsPage')
);
const CreateTemplateItemPage = lazy(
  () => import('pages/configuration/templates/template-detail/items/create/CreateTemplateItem')
);
const UpdateTemplateItemPage = lazy(
  () => import('pages/configuration/templates/template-detail/items/update/UpdateTemplateItemPage')
);
const TemplateTriggersPage = lazy(
  () => import('pages/configuration/templates/template-detail/triggers/TemplateTriggersPage')
);
const CreateTemplateTriggerPage = lazy(
  () =>
    import(
      'pages/configuration/templates/template-detail/triggers/create/CreateTemplateTriggerPage'
    )
);
const UpdateTemplateTriggerPage = lazy(
  () =>
    import('pages/configuration/templates/template-detail/triggers/update/UpdateTemplateTriggerPage')
);
const TemplateGraphsConfigurationPage = lazy(
  () => import('pages/configuration/templates/template-detail/graphs/TemplateGraphsPage')
);
const TemplateDiscoveryRulesPage = lazy(
  () =>
    import(
      'pages/configuration/templates/template-detail/discovery-rules/TemplateDiscoveryRulesPage'
    )
);
const TemplateWebScenariosPage = lazy(
  () =>
    import('pages/configuration/templates/template-detail/web-scenarios/TemplateWebScenariosPage')
);

// Backup
const BackupPage = lazy(() => import('pages/configuration/backup/BackupPage'));

// Host groups pages
const HostsConfiguratonPage = lazy(() => import('pages/configuration/hosts/HostsPage'));
const HostItemsPage = lazy(
  () => import('pages/configuration/hosts/host-detail/items/HostItemsPage')
);
const CreateHostItemPage = lazy(
  () => import('pages/configuration/hosts/host-detail/items/create/CreateHostItemPage')
);
const UpdateHostItemPage = lazy(
  () => import('pages/configuration/hosts/host-detail/items/update/UpdateHostItemPage')
);
const HostTriggersPage = lazy(
  () => import('pages/configuration/hosts/host-detail/triggers/HostTriggersPage')
);
const CreateHostTriggerPage = lazy(
  () => import('pages/configuration/hosts/host-detail/triggers/create/CreateHostTriggerPage')
);
const UpdateHostTriggerPage = lazy(
  () => import('pages/configuration/hosts/host-detail/triggers/update/UpdateHostTriggerPage')
);
const HostGraphsConfigurationPage = lazy(
  () => import('pages/configuration/hosts/host-detail/graphs/HostGraphsPage')
);
const HostDiscoveryRulesPage = lazy(
  () => import('pages/configuration/hosts/host-detail/discovery-rules/HostDiscoveryRulesPage')
);
const HostWebScenariosPage = lazy(
  () => import('pages/configuration/hosts/host-detail/web-scenarios/HostWebScenariosPage')
);

// Discovery rule pages
const DiscoveryRulePage = lazy(() => import('pages/configuration/discovery/DiscoveryPage'));
const CreateDiscoveryRulePage = lazy(
  () => import('pages/configuration/discovery/create/CreateDiscoveryPage')
);
const UpdateDiscoveryRulePage = lazy(
  () => import('pages/configuration/discovery/update/UpdateDiscoveryRulePage')
);

// USB devices pages
const UsbDevicesPage = lazy(() => import('pages/configuration/usb-devices/UsbDevicesPage'));

// USB device group pages
const UsbDeviceGrousPage = lazy(
  () => import('pages/configuration/usb-device-groups/UsbDeviceGroupsPage')
);
const CreateUsbDeviceGroupPage = lazy(
  () => import('pages/configuration/usb-device-groups/create/CreateUsbDeviceGroupPage')
);
const UpdateUsbDeviceGroupPage = lazy(
  () => import('pages/configuration/usb-device-groups/update/UpdateUsbDeviceGroupPage')
);

// Event correlation pages
const EventCorrelationPage = lazy(
  () => import('pages/configuration/event-correlation/EventCorrelationPage')
);
const CreateEventCorrelationPage = lazy(
  () => import('pages/configuration/event-correlation/create/CreateEventCorrelationPage')
);
const UpdateEventCorrelationPage = lazy(
  () => import('pages/configuration/event-correlation/update/UpdateEventCorrelationPage')
);

// Maintenance pages
const MaintenancePage = lazy(() => import('pages/configuration/maintenance/MaintenancePage'));
const CreateMaintenancePage = lazy(
  () => import('pages/configuration/maintenance/create/CreateMaintenancePage')
);
const UpdateMaintenancePage = lazy(
  () => import('pages/configuration/maintenance/update/UpdateMaintenancePage')
);

// ACTIONS pages
const ActionsPage = lazy(() => import('pages/configuration/actions/ActionsPage'));
const CreateActionPage = lazy(() => import('pages/configuration/actions/create/CreateActionPage'));
const UpdateActionPage = lazy(() => import('pages/configuration/actions/update/UpdateActionPage'));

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
const CreateImagePage = lazy(
  () => import('pages/administration/general/images/create/CreateImagesPage')
);
const UpdateImagePage = lazy(
  () => import('pages/administration/general/images/update/UpdateImagesPage')
);

const UsersPage = lazy(() => import('pages/administration/users/UsersPage'));
const CreateUserPage = lazy(() => import('pages/administration/users/create/CreateUserPage'));
const UpdateUserPage = lazy(() => import('pages/administration/users/update/UpdateUserPage'));

const UserGroupsPage = lazy(() => import('pages/administration/user-groups/UserGroupsPage'));
const CreateUserGroupPage = lazy(
  () => import('pages/administration/user-groups/create/CreateUserGroupPage')
);
const UpdateUserGroupPage = lazy(
  () => import('pages/administration/user-groups/update/UpdateUserGroupPage')
);

const ProxiesPage = lazy(() => import('pages/administration/proxies/ProxiesPage'));
const CreateProxyPage = lazy(() => import('pages/administration/proxies/create/CreateProxyPage'));
const UpdateProxyPage = lazy(() => import('pages/administration/proxies/update/UpdateProxyPage'));

const MediaTypesPage = lazy(() => import('pages/administration/media-types/MediaTypesPage'));
const CreateMediaTypePage = lazy(
  () => import('pages/administration/media-types/create/CreateMediaTypePage')
);
const UpdateMediaTypePage = lazy(
  () => import('pages/administration/media-types/update/UpdateMediaTypePage')
);

const ScriptsPage = lazy(() => import('pages/administration/scripts/ScriptsPage'));
const CreateScriptPage = lazy(() => import('pages/administration/scripts/create/CreateScriptPage'));
const UpdateScriptPage = lazy(() => import('pages/administration/scripts/update/UpdateScriptPage'));

const UserRolesPage = lazy(() => import('pages/administration/user-roles/UserRolesPage'));
const CreateUserRolePage = lazy(
  () => import('pages/administration/user-roles/create/CreateUserRolePage')
);
const UpdateUserRolePage = lazy(
  () => import('pages/administration/user-roles/update/UpdateUserRolePage')
);

// Login page
const LoginPage = lazy(() => import('pages/login/LoginPage'));

const ComponentsPage = lazy(() => import('pages/ComponentsPage'));

// Not found page
const NotFoundPage = lazy(() => import('pages/not-found/NotFoundPage'));

const ProfilePage = lazy(() => import('pages/profile/ProfilePage'));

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

                <Route path="custom-dashboard">
                  <Route index element={<CustomDashboardPage />} />
                  {/* <Route path={`:id`} element={<HostDetailPage />} /> */}
                  <Route path={'custom-dashboard'} index element={<CustomDashboardPage />} />
                  <Route path={`create`} element={<CreateCustomDashboardPage />} />
                  <Route path={`update/:id/`} element={<UpdateCustomDashboardPage />} />
                  <Route path={`view/:id/`} element={<DashboardDetailPage />} />
                </Route>

                <Route path={'vulners'}>
                  <Route index element={<Navigate to="/vulners/dashboard" replace />} />
                  <Route path={'dashboard'} index element={<VulnersPage />} />

                  <Route path="cves">
                    <Route index element={<CvesPage />} />
                    <Route path={`:id/`} element={<CveDetailPage />} />
                  </Route>

                  <Route path="vulner-hosts">
                    <Route index element={<ListOfHostsPage />} />
                    <Route path={`:scan_id/:port/`} element={<VulnerHostsDetailPage />} />
                  </Route>
                </Route>

                <Route path="problems">
                  <Route index element={<ProblemsPage />} />
                  <Route path={`:eventID`} element={<ProblemDetailsPage />} />
                </Route>

                <Route path="latest-data">
                  <Route index element={<LatestDataPage />} />
                  <Route path={`:id/`} element={<ItemValuesPage />} />
                  <Route path={`history/:id/`} element={<ItemHistoryPage />} />
                </Route>

                <Route path="maps">
                  <Route index element={<MapsPage />} />
                  <Route path={`create`} element={<CreateMapPage />} />
                  <Route path={`update/:id/`} element={<UpdateMapPage />} />
                  <Route path={`constructor/:id/`} element={<MapConstructorPage />} />
                  <Route path={`problems/:id/`} element={<MapProblemsPage />} />
                  <Route path={`update-map-topology/:id/`} element={<UpdateMapTopologyPage />} />
                </Route>

                <Route path="hosts">
                  <Route index element={<HostsPage />} />
                  {/* <Route path={`:id`} element={<HostDetailPage />} /> */}
                  <Route path={`create`} element={<CreateHostPage />} />
                  <Route path={`update/:id/`} element={<UpdateHostPage />} />
                  <Route path={`graphs/:id/`} element={<HostGraphsPage />} />
                  <Route path={`dashboards/:id/`} element={<HostDashboardPage />} />

                  <Route path="web-scenarios">
                    <Route index element={<MonitoringHostWebScenariosPage />} />
                    <Route path={`detail/:id/`} element={<MonitoringHostWebScenarioDetailPage />} />
                  </Route>
                </Route>

                <Route path={'discovery'} element={<DiscoveryPage />} />
              </Route>

              <Route path={'inventory'}>
                <Route index element={<Navigate to="/inventory/overview" replace />} />
                <Route path={'overview'} index element={<OverviewPage />} />

                <Route path="hosts">
                  <Route index element={<HostInventoryPage />} />
                  <Route path={`:id/`} element={<HostInventoryDetailPage />} />
                </Route>
              </Route>

              <Route path={'reports'}>
                <Route index element={<Navigate to="/reports/system-infomation" replace />} />
                <Route path={'system-information'} index element={<SystemInformationPage />} />

                <Route path="scheduled-reports">
                  <Route index element={<ScheduledReportsPage />} />
                  <Route path={`create`} element={<CreateScheduledReportPage />} />
                  <Route path={`update/:id/`} element={<UpdateScheduledReportPage />} />
                </Route>

                <Route path={'availability-report'} index element={<AvailabilityReportPage />} />
                <Route
                  path={'availability-report/:id'}
                  index
                  element={<AvailabilityReportGraphPage />}
                />
                <Route path={'triggers-top-100'} index element={<TriggersTop100Page />} />
                <Route path={'audit'} index element={<AuditPage />} />
                <Route path={'action-log'} index element={<ActionLogPage />} />

                <Route path="topology">
                  <Route index element={<TopologyPage />} />
                  <Route path={`create`} element={<CreateTopologyPage />} />
                  <Route path={`update/:id/`} element={<UpdateTopologyPage />} />
                  <Route path={`detail/:id/`} element={<TopologyDetailPage />} />
                </Route>

                <Route path={'critical-incident'} index element={<CriticalIncidentsPage />} />
                <Route path={'top-risk-hosts'} index element={<TopRiskHostsPage />} />
                <Route path={'risk-heat'} index element={<RiskHeatPage />} />
                <Route
                  path={'capacity-and-performance-forecast'}
                  index
                  element={<CapacityAndPerformanceForecast />}
                />
                <Route path={'executive-summary'} index element={<ExecutiveSummaryPage />} />
              </Route>

              <Route path={'configuration'}>
                <Route index element={<Navigate to="/configuration/host-groups" replace />} />

                <Route path={'backup'} index element={<BackupPage />} />

                <Route path="host-groups">
                  <Route index element={<HostGroupsPage />} />
                  <Route path={`create`} element={<CreateHostGroupsPage />} />
                  <Route path={`update/:id/`} element={<UpdateHostGroupPage />} />
                </Route>

                <Route path="templates">
                  <Route index element={<TemplatesPage />} />
                  <Route path={`create`} element={<CreateTemplatePage />} />
                  <Route path={`update/:id/`} element={<UpdateTemplatePage />} />

                  <Route path="items">
                    <Route index element={<TemplateItemsPage />} />
                    <Route path={`:templateid/create`} element={<CreateTemplateItemPage />} />
                    <Route
                      path={`:templateid/update/:itemid`}
                      element={<UpdateTemplateItemPage />}
                    />
                  </Route>

                  <Route path="triggers">
                    <Route index element={<TemplateTriggersPage />} />
                    <Route path={`:templateid/create`} element={<CreateTemplateTriggerPage />} />
                    <Route
                      path={`:templateid/update/:triggerid`}
                      element={<UpdateTemplateTriggerPage />}
                    />
                  </Route>

                  <Route path={`graphs`} element={<TemplateGraphsConfigurationPage />} />
                  <Route path={`discovery-rules`} element={<TemplateDiscoveryRulesPage />} />
                  <Route path={`web-scenarios`} element={<TemplateWebScenariosPage />} />
                </Route>

                <Route path="hosts">
                  <Route index element={<HostsConfiguratonPage />} />
                  <Route path={`create`} element={<CreateHostPage />} />
                  <Route path={`update/:id/`} element={<UpdateHostPage />} />

                  <Route path="items">
                    <Route index element={<HostItemsPage />} />
                    <Route path={`:hostid/create`} element={<CreateHostItemPage />} />
                    <Route path={`:hostid/update/:itemid`} element={<UpdateHostItemPage />} />
                  </Route>

                  <Route path={`triggers`} element={<HostTriggersPage />} />

                  <Route path="triggers">
                    <Route index element={<HostTriggersPage />} />
                    <Route path={`:hostid/create`} element={<CreateHostTriggerPage />} />
                    <Route path={`:hostid/update/:triggerid`} element={<UpdateHostTriggerPage />} />
                  </Route>

                  <Route path={`graphs`} element={<HostGraphsConfigurationPage />} />
                  <Route path={`discovery-rules`} element={<HostDiscoveryRulesPage />} />
                  <Route path={`web-scenarios`} element={<HostWebScenariosPage />} />
                </Route>

                <Route path="discovery">
                  <Route index element={<DiscoveryRulePage />} />
                  <Route path={`create`} element={<CreateDiscoveryRulePage />} />
                  <Route path={`update/:id/`} element={<UpdateDiscoveryRulePage />} />
                </Route>

                <Route path="maintenance">
                  <Route index element={<MaintenancePage />} />
                  <Route path={`create`} element={<CreateMaintenancePage />} />
                  <Route path={`update/:id/`} element={<UpdateMaintenancePage />} />
                </Route>

                <Route path="actions">
                  <Route path={`:eventsource`} element={<ActionsPage />} />
                  <Route path={`:eventsource/create`} element={<CreateActionPage />} />
                  <Route path={`:eventsource/update/:id`} element={<UpdateActionPage />} />
                </Route>

                <Route path="event-correlation">
                  <Route index element={<EventCorrelationPage />} />
                  <Route path={`create`} element={<CreateEventCorrelationPage />} />
                  <Route path={`update/:id/`} element={<UpdateEventCorrelationPage />} />
                </Route>

                <Route path="usb-devices">
                  <Route index element={<UsbDevicesPage />} />
                </Route>

                <Route path="usb-device-groups">
                  <Route index element={<UsbDeviceGrousPage />} />
                  <Route path={`create`} element={<CreateUsbDeviceGroupPage />} />
                  <Route path={`update/:id/`} element={<UpdateUsbDeviceGroupPage />} />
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

                  <Route path="images">
                    <Route index element={<ImagesPage />} />
                    <Route path={`create`} element={<CreateImagePage />} />
                    <Route path={`update/:id/`} element={<UpdateImagePage />} />
                  </Route>

                  <Route path={'macros'} index element={<MacrosPage />} />
                </Route>

                <Route path="user-groups">
                  <Route index element={<UserGroupsPage />} />
                  <Route path={`create`} element={<CreateUserGroupPage />} />
                  <Route path={`update/:id/`} element={<UpdateUserGroupPage />} />
                </Route>

                <Route path="topology">
                  <Route index element={<TopologyPage />} />
                  <Route path={`create`} element={<CreateTopologyPage />} />
                  <Route path={`update/:id/`} element={<UpdateTopologyPage />} />
                  <Route path={`detail/:id/`} element={<TopologyDetailPage />} />
                </Route>

                <Route path="proxies">
                  <Route index element={<ProxiesPage />} />
                  <Route path={`create`} element={<CreateProxyPage />} />
                  <Route path={`update/:id/`} element={<UpdateProxyPage />} />
                </Route>

                <Route path="media-types">
                  <Route index element={<MediaTypesPage />} />
                  <Route path={`create`} element={<CreateMediaTypePage />} />
                  <Route path={`update/:id/`} element={<UpdateMediaTypePage />} />
                </Route>

                <Route path="scripts">
                  <Route index element={<ScriptsPage />} />
                  <Route path={`create`} element={<CreateScriptPage />} />
                  <Route path={`update/:id/`} element={<UpdateScriptPage />} />
                </Route>

                <Route path="user-roles">
                  <Route index element={<UserRolesPage />} />
                  <Route path={`create`} element={<CreateUserRolePage />} />
                  <Route path={`update/:id/`} element={<UpdateUserRolePage />} />
                </Route>

                <Route path="users">
                  <Route index element={<UsersPage />} />
                  <Route path={`create`} element={<CreateUserPage />} />
                  <Route path={`update/:id/`} element={<UpdateUserPage />} />
                </Route>
              </Route>

              <Route path={'/'} element={<Navigate to={'/monitoring'} replace />} />
              <Route path={'/profile'} element={<ProfilePage />} />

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

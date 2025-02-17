enum AuthMethods {
  login = 'user.login',
  logout = 'user.logout',
  checkAuthentication = 'user.checkAuthentication'
}

enum DashboardMethods {
  dashboardGet = 'dashboard.get',
  dashboardGetWithPagination = 'dashboard.get_with_pagination',
  dashboardCreate = 'dashboard.create',
  dashboardUpdate = 'dashboard.update',
  dashboardDelete = 'dashboard.delete',
  serverGet = 'hanode.get'
}

enum ProxyMethods {
  proxyGet = 'proxy.get',
  proxyGetWithPagination = 'proxy.get_with_pagination',
  proxyCreate = 'proxy.create',
  proxyUpdate = 'proxy.update',
  proxyDelete = 'proxy.delete'
}

enum ProblemMethods {
  problemGet = 'problem.get',
  problemGetWithPagination = 'event.get_with_pagination'
}

enum ItemMethods {
  itemGet = 'item.get',
  itemGetWithPagination = 'item.get_with_pagination',
  itemCreate = 'item.create',
  itemUpdate = 'item.update',
  itemDelete = 'item.delete'
}

enum WebScenariosMethods {
  httpTestGet = 'httptest.get',
  httpTestGetWithPagination = 'httptest.get_with_pagination',
  httpTestCreate = 'httptest.create',
  httpTestUpdate = 'httptest.update',
  httpTestDelete = 'httptest.delete'
}

enum LLDRuleMethods {
  discoveryRuleGet = 'discoveryrule.get',
  discoveryRuleGetWithPagination = 'discoveryrule.get_with_pagination',
  discoveryRuleCreate = 'discoveryrule.create',
  discoveryRuleUpdate = 'discoveryrule.update',
  discoveryRuleDelete = 'discoveryrule.delete'
}

enum TriggerMethods {
  triggerGet = 'trigger.get',
  triggerGetWithPagination = 'trigger.get_with_pagination',
  triggerCreate = 'trigger.create',
  triggerUpdate = 'trigger.update',
  triggerDelete = 'trigger.delete'
}

enum GraphMethods {
  graphGet = 'graph.get',
  graphGetWithPagination = 'graph.get_with_pagination',
  graphCreate = 'graph.create',
  graphUpdate = 'graph.update',
  graphDelete = 'graph.delete'
}

enum HostMethods {
  hostGet = 'host.get',
  hostGetWithPagination = 'host.get_with_pagination',
  hostCreate = 'host.create',
  hostUpdate = 'host.update',
  hostDelete = 'host.delete'
}

enum HttpTestMethods {
  httpTestGet = 'httptest.get',
  httpTestGetWithPagination = 'httptest.get_with_pagination',
  httpTestCreate = 'httptest.create',
  httpTestUpdate = 'httptest.update',
  httpTestDelete = 'httptest.delete'
}

enum MapMethods {
  mapGet = 'map.get',
  mapGetWithPagination = 'map.get_with_pagination',
  mapCreate = 'map.create',
  mapUpdate = 'map.update',
  mapDelete = 'map.delete'
}

enum UserMethods {
  userGet = 'user.get',
  userGetWithPagination = 'user.get_with_pagination',
  userCreate = 'user.create',
  userUpdate = 'user.update',
  userDelete = 'user.delete'
}

enum ImageMethods {
  imageGet = 'image.get',
  imageCreate = 'image.create',
  imageUpdate = 'image.update',
  imageDelete = 'image.delete'
}

enum UserRoleMethods {
  userRoleGet = 'role.get',
  userRoleGetWithPagination = 'role.get_with_pagination',
  userRoleCreate = 'role.create',
  userRoleUpdate = 'role.update',
  userRoleDelete = 'role.delete'
}

enum UserGroupMethods {
  userGroupGet = 'usergroup.get',
  userGroupGetWithPagination = 'usergroup.get_with_pagination',
  userGroupCreate = 'usergroup.create',
  userGroupUpdate = 'usergroup.update',
  userGroupDelete = 'usergroup.delete'
}

enum HostGroupMethods {
  hostGroupGet = 'hostgroup.get',
  hostGroupGetWithPagination = 'hostgroup.get_with_pagination',
  hostGroupCreate = 'hostgroup.create',
  hostGroupUpdate = 'hostgroup.update',
  hostGroupDelete = 'hostgroup.delete'
}

enum MediaTypeMethods {
  mediaTypeGet = 'mediatype.get',
  mediaTypeGetWithPagination = 'mediatype.get_with_pagination',
  mediaTypeCreate = 'mediatype.create',
  mediaTypeUpdate = 'mediatype.update',
  mediaTypeDelete = 'mediatype.delete'
}

enum TemplateMethods {
  templateGet = 'template.get',
  templateGetWithPagination = 'template.get_with_pagination',
  templateDelete = 'template.delete',
  templateUpdate = 'template.update',
  templateCreate = 'template.create'
}

enum HouseKeepingMethods {
  houseKeepingGet = 'housekeeping.get',
  houseKeepingUpdate = 'housekeeping.update'
}

enum SettingsMethods {
  settingsGet = 'settings.get',
  settingsUpdate = 'settings.update'
}

enum UserMacrosMethods {
  userMacroGet = 'usermacro.get',
  userMacroCreateGlobal = 'usermacro.createGlobal',
  userMacroUpdateGlobal = 'usermacro.updateGlobal',
  userMacroDeleteGlobal = 'usermacro.deleteGlobal'
}

enum ScheduledReportsMethods {
  scheduleReportGet = 'report.get',
  scheduleReportGetWithPagination = 'report.get_with_pagination',
  scheduleReportCreate = 'report.create',
  scheduleReportUpdate = 'report.update',
  scheduleReportDelete = 'report.delete'
}

enum ScriptMethods {
  scriptGet = 'script.get',
  scriptGetWithPagination = 'script.get_with_pagination',
  scriptDelete = 'script.delete',
  scriptUpdate = 'script.update',
  scriptCreate = 'script.create',
  scriptExecute = 'script.execute'
}

enum DiscoveryRuleMethods {
  dRuleGet = 'drule.get',
  dRuleGetWithPagination = 'drule.get_with_pagination',
  dRuleDelete = 'drule.delete',
  dRuleUpdate = 'drule.update',
  dRuleCreate = 'drule.create'
}

enum EventCorrelationMethods {
  eventCorrelationGet = 'correlation.get',
  eventCorrelationGetWithPagination = 'correlation.get_with_pagination',
  eventCorrelationDelete = 'correlation.delete',
  eventCorrelationUpdate = 'correlation.update',
  eventCorrelationCreate = 'correlation.create'
}

enum ActionMethods {
  actionGet = 'action.get',
  actionGetWithPagination = 'action.get_with_pagination',
  actionDelete = 'action.delete',
  actionUpdate = 'action.update',
  actionCreate = 'action.create'
}

enum MaintenanceMethods {
  maintenanceGet = 'maintenance.get',
  maintenanceGetWithPagination = 'maintenance.get_with_pagination',
  maintenanceDelete = 'maintenance.delete',
  maintenanceUpdate = 'maintenance.update',
  maintenanceCreate = 'maintenance.create'
}

export {
  AuthMethods,
  DashboardMethods,
  DiscoveryRuleMethods,
  EventCorrelationMethods,
  GraphMethods,
  HostGroupMethods,
  HostMethods,
  HouseKeepingMethods,
  HttpTestMethods,
  ImageMethods,
  ItemMethods,
  LLDRuleMethods,
  MaintenanceMethods,
  MapMethods,
  MediaTypeMethods,
  ProblemMethods,
  ProxyMethods,
  ScheduledReportsMethods,
  ScriptMethods,
  SettingsMethods,
  TemplateMethods,
  TriggerMethods,
  UserGroupMethods,
  UserMacrosMethods,
  UserMethods,
  UserRoleMethods,
  WebScenariosMethods,
  ActionMethods
};


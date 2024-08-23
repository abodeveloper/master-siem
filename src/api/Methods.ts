enum AuthMethods {
  login = 'user.login',
  checkAuthentication = 'user.checkAuthentication'
}

enum DashboardMethods {
  dashboardGet = 'dashboard.get',
  dashboardCreate = 'dashboard.create',
  dashboardUpdate = 'dashboard.update',
  dashboardDelete = 'dashboard.delete',
  serverGet = 'hanode.get'
}

enum ProblemMethods {
  problemGet = 'problem.get',
  problemGetWithPagination = 'event.get_with_pagination'
}

enum ItemMethods {
  itemGet = 'item.get',
  itemGetWithPagination = 'item.get_with_pagination'
}

enum HostMethods {
  hostGet = 'host.get',
  hostGetWithPagination = 'host.get_with_pagination',
  hostCreate = 'host.create',
  hostUpdate = 'host.update',
  hostDelete = 'host.delete'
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
  userCreate = 'user.create',
  userUpdate = 'user.update',
  userDelete = 'user.delete'
}

enum UserGroupMethods {
  userGroupGet = 'usergroup.get'
}

enum HostGroupMethods {
  hostGroupGet = 'hostgroup.get',
  hostGroupGetWithPagination = 'hostgroup.get_with_pagination',
  hostGroupCreate = 'hostgroup.create',
  hostGroupUpdate = 'hostgroup.update',
  hostGroupDelete = 'hostgroup.delete'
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

export {
  DashboardMethods,
  ScheduledReportsMethods,
  UserMethods,
  AuthMethods,
  HostGroupMethods,
  HostMethods,
  HouseKeepingMethods,
  ItemMethods,
  MapMethods,
  ProblemMethods,
  SettingsMethods,
  TemplateMethods,
  UserGroupMethods,
  UserMacrosMethods
};

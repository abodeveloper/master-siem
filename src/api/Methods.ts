enum AuthMethods {
  login = 'user.login',
  checkAuthentication = 'user.checkAuthentication'
}

enum ProblemMethods {
  problemGet = 'problem.get',
  problemGetWithPagination = 'problem.get_with_pagination'
}

enum HostMethods {
  hostGet = 'host.get',
  hostGetWithPagination = 'host.get_with_pagination',
  hostCreate = 'host.create',
  hostUpdate = 'host.update',
  hostDelete = 'host.delete'
}

enum HostGroupMethods {
  hostGroupGet = 'hostgroup.get',
  hostGroupCreate = 'hostgroup.create',
  hostGroupUpdate = 'hostgroup.update',
  hostGroupDelete = 'hostgroup.delete'
}

enum SettingsMethods {
  settingsGet = 'settings.get',
  settingsUpdate = 'settings.update'
}

export { AuthMethods, HostMethods, HostGroupMethods, ProblemMethods, SettingsMethods };

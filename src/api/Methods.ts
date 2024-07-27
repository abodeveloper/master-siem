enum AuthMethods {
  login = 'user.login',
  checkAuthentication = 'user.checkAuthentication'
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

enum HostGroupMethods {
  hostGroupGet = 'hostgroup.get',
  hostGroupCreate = 'hostgroup.create',
  hostGroupUpdate = 'hostgroup.update',
  hostGroupDelete = 'hostgroup.delete'
}

enum TemplateMethods {
  templateGet = 'template.get',
  templateGetWithPagination = 'template.get_with_pagination'
}

enum SettingsMethods {
  settingsGet = 'settings.get',
  settingsUpdate = 'settings.update'
}

export {
  AuthMethods,
  TemplateMethods,
  HostMethods,
  ItemMethods,
  HostGroupMethods,
  ProblemMethods,
  SettingsMethods
};

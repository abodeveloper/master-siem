enum AuthMethods {
  login = 'user.login',
  checkAuthentication = 'user.checkAuthentication'
}

enum ProblemMethods {
  problemGet = 'problem.get'
}

enum HostMethods {
  hostGet = 'host.get',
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

export { AuthMethods, HostMethods, HostGroupMethods, ProblemMethods };

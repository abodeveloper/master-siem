import { UserRoleFormInterface, UserRoleInterface } from 'interfaces/api/user-role.interface';
import { get } from 'lodash';

export function prepareUserRoleDto(item: UserRoleFormInterface) {
  const name = get(item, 'name');
  const type = get(item, 'type');

  const ui_default_access = get(item, 'ui_default_access');
  const actions_default_access = get(item, 'actions_default_access');

  const api_access = get(item, 'api_access');
  const api_mode = get(item, 'api_mode');
  const api = get(item, 'api', []);

  let monitoringKeys: string[] = [];
  let servicesKeys: string[] = [];
  let inventoryKeys: string[] = [];
  let reportsKeys: string[] = [];
  let configurationKeys: string[] = [];
  let administrationKeys: string[] = [];

  let actionKeys: string[] = [];

  if (type === '1') {
    monitoringKeys = ['dashboard', 'hosts', 'maps', 'problems', 'latest_data'];
    servicesKeys = ['services', 'sla_report'];
    inventoryKeys = ['overview', 'hosts'];
    reportsKeys = ['top_triggers', 'availability_report'];
    configurationKeys = [];
    administrationKeys = [];

    actionKeys = [
      'edit_dashboards',
      'edit_maps',
      'add_problem_comments',
      'change_severity',
      'acknowledge_problems',
      'close_problems',
      'execute_scripts',
      'manage_api_tokens'
    ];
  } else if (type === '2') {
    monitoringKeys = ['dashboard', 'hosts', 'maps', 'problems', 'latest_data', 'discovery'];
    servicesKeys = ['services', 'sla', 'actions', 'sla_report'];
    inventoryKeys = ['overview', 'hosts'];
    reportsKeys = ['top_triggers', 'availability_report', 'scheduled_reports', 'notifications'];
    configurationKeys = [
      'host_groups',
      'templates',
      'hosts',
      'maintenance',
      'actions',
      'discovery'
    ];
    administrationKeys = [];

    actionKeys = [
      'edit_dashboards',
      'edit_maps',
      'add_problem_comments',
      'change_severity',
      'acknowledge_problems',
      'close_problems',
      'execute_scripts',
      'manage_api_tokens',
      'edit_maintenance',
      'manage_scheduled_reports',
      'manage_sla'
    ];
  } else if (type === '3') {
    monitoringKeys = ['dashboard', 'hosts', 'maps', 'problems', 'latest_data', 'discovery'];
    servicesKeys = ['services', 'sla', 'actions', 'sla_report'];
    inventoryKeys = ['overview', 'hosts'];
    reportsKeys = [
      'system_info',
      'top_triggers',
      'availability_report',
      'scheduled_reports',
      'notifications',
      'audit',
      'action_log'
    ];
    configurationKeys = [
      'host_groups',
      'templates',
      'hosts',
      'maintenance',
      'actions',
      'discovery',
      'event_correlation'
    ];
    administrationKeys = [
      'general',
      'proxies',
      'authentication',
      'user_groups',
      'user_roles',
      'users',
      'media_types',
      'scripts',
      'queue'
    ];

    actionKeys = [
      'edit_dashboards',
      'edit_maps',
      'add_problem_comments',
      'change_severity',
      'acknowledge_problems',
      'close_problems',
      'execute_scripts',
      'manage_api_tokens',
      'edit_maintenance',
      'manage_scheduled_reports',
      'manage_sla'
    ];
  }

  const monitoring = Object.entries(get(item, 'monitoring', {}))
    .filter(([key]) => monitoringKeys.includes(key))
    .map(([key, value]) => ({
      name: `monitoring.${key}`,
      status: value ? '1' : '0'
    }));

  const services = Object.entries(get(item, 'services', {}))
    .filter(([key]) => servicesKeys.includes(key))
    .map(([key, value]) => ({
      name: `services.${key}`,
      status: value ? '1' : '0'
    }));

  const inventory = Object.entries(get(item, 'inventory', {}))
    .filter(([key]) => inventoryKeys.includes(key))
    .map(([key, value]) => ({
      name: `inventory.${key}`,
      status: value ? '1' : '0'
    }));

  const reports = Object.entries(get(item, 'reports', {}))
    .filter(([key]) => reportsKeys.includes(key))
    .map(([key, value]) => ({
      name: `reports.${key}`,
      status: value ? '1' : '0'
    }));

  const configuration = Object.entries(get(item, 'configuration', {}))
    .filter(([key]) => configurationKeys.includes(key))
    .map(([key, value]) => ({
      name: `configuration.${key}`,
      status: value ? '1' : '0'
    }));

  const administration = Object.entries(get(item, 'administration', {}))
    .filter(([key]) => administrationKeys.includes(key))
    .map(([key, value]) => ({
      name: `administration.${key}`,
      status: value ? '1' : '0'
    }));

  const actions = Object.entries(get(item, 'actions', {}))
    .filter(([key]) => actionKeys.includes(key))
    .map(([key, value]) => ({
      name: `actions.${key}`,
      status: value ? '1' : '0'
    }));

  return {
    ...(name && { name }),
    ...(type && { type }),
    rules: {
      ui: [
        ...monitoring,
        ...services,
        ...inventory,
        ...reports,
        ...configuration,
        ...administration
      ],
      ...(typeof ui_default_access === 'boolean' && {
        'ui.default_access': ui_default_access ? '1' : '0'
      }),

      ...(typeof api_access === 'boolean' && {
        'api.access': api_access ? '1' : '0'
      }),
      ...(api_mode && { 'api.mode': api_mode }),
      ...(api && { api }),

      ...(actions && { actions }),
      ...(typeof actions_default_access === 'boolean' && {
        'actions.default_access': actions_default_access ? '1' : '0'
      })
    }
  };
}

export function prepareUserRoleForEditDto(item: UserRoleInterface) {
  const name = get(item, 'name');
  const type = get(item, 'type');
  const rules = get(item, 'rules', {});

  const uiRules = get(rules, 'ui', []).reduce((acc: any, item: any) => {
    acc[item.name] = item.status === '1';
    return acc;
  }, {});

  const actionsRules = get(rules, 'actions', []).reduce((acc: any, item: any) => {
    acc[item.name] = item.status === '1';
    return acc;
  }, {});

  const ui_default_access = get(rules, 'ui.default_access');
  const actions_default_access = get(rules, 'actions.default_access');
  const api_access = get(rules, 'api.access');
  const api_mode = get(rules, 'api.mode');
  const api = get(rules, 'api');

  return {
    ...(name && { name }),
    ...(type && { type }),
    ...uiRules,
    ...(actionsRules && { actions: actionsRules }),
    ...(ui_default_access && { ui_default_access: ui_default_access == '1' ? true : false }),
    ...(actions_default_access && {
      actions_default_access: actions_default_access == '1' ? true : false
    }),

    ...(api_access && { api_access: api_access == '1' ? true : false }),
    ...(api_mode && { api_mode }),
    ...(api && { api })
  };
}

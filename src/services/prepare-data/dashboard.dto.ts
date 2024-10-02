import { DashboardFormInterface, DashboardInterface } from 'interfaces/api/dashboard.interface';
import { get, isEmpty } from 'lodash';

export function prepareDashboardDto(item: DashboardFormInterface) {
  const name = get(item, 'name');
  const display_period = get(item, 'display_period');
  const auto_start = get(item, 'auto_start');
  const users = get(item, 'users', {});
  const pages = get(item, 'pages', []);

  return {
    ...(name && { name }),
    ...(display_period && { display_period }),
    ...(typeof auto_start === 'boolean' && { auto_start: auto_start ? 1 : 0 }),
    ...(users && { users: [{ userid: users, permission: 2 }] }),
    ...(pages && { pages: isEmpty(pages) ? [{ widgets: [] }] : pages })
  };
}

export function prepareDashboardForEditDto(item: DashboardInterface) {
  const name = get(item, 'name');
  const display_period = get(item, 'display_period');
  const auto_start = get(item, 'auto_start');
  const users = get(item, 'users', []);
  const pages = get(item, 'pages', []);

  return {
    ...(name && { name }),
    ...(display_period && { display_period }),
    auto_start: Number(auto_start) === 1 ? true : false,
    ...(!isEmpty(users) && { users: get(users[0], 'userid') }),
    ...(pages && { pages })
  };
}

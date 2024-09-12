import { UserGroupFormInterface, UserGroupInterface } from 'interfaces/api/user-group.interface';
import { get } from 'lodash';

export function prepareUserGroupDto(item: UserGroupFormInterface) {
  const name = get(item, 'name');
  const gui_access = get(item, 'gui_access');
  const users = get(item, 'users', []);

  const users_status = get(item, 'users_status');
  const debug_mode = get(item, 'debug_mode');

  return {
    ...(name && { name }),
    ...(gui_access && { gui_access }),

    ...(users && {
      users: users.map((item: any) => {
        return {
          userid: item
        };
      })
    }),

    ...(typeof users_status === 'boolean' && {
      users_status: users_status ? '0' : '1'
    }),
    ...(typeof debug_mode === 'boolean' && {
      debug_mode: debug_mode ? '1' : '0'
    })
  };
}

export function prepareUserGroupForEditDto(item: UserGroupInterface) {
  const name = get(item, 'name');
  const gui_access = get(item, 'gui_access');

  const users = get(item, 'users', []);

  const users_status = get(item, 'users_status');
  const debug_mode = get(item, 'debug_mode');

  return {
    ...(name && { name }),
    ...(gui_access && { gui_access }),
    ...(users && {
      users: users.map((item: any) => {
        return item.userid;
      })
    }),
    ...(users_status && { users_status: users_status == '0' ? true : false }),
    ...(debug_mode && { debug_mode: debug_mode == '1' ? true : false })
  };
}

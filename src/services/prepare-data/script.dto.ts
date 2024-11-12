import { ScriptFormInterface, ScriptInterface } from 'interfaces/api/script.interface';
import { get } from 'lodash';

export function prepareScriptDto(item: ScriptFormInterface) {
  const type = get(item, 'type');
  const name = get(item, 'name');
  const scope = get(item, 'scope');
  const groupid = get(item, 'groupid');
  const description = get(item, 'description');

  // scope 2 or 4
  const menu_path = get(item, 'menu_path');
  const usrgrpid = get(item, 'usrgrpid');
  const host_access = get(item, 'host_access');

  // types
  const parameters = get(item, 'parameters');
  const command = get(item, 'command');
  const timeout = get(item, 'timeout');

  const execute_on = get(item, 'execute_on');

  const authtype = get(item, 'authtype');
  const username = get(item, 'username');
  const password = get(item, 'password');
  const publickey = get(item, 'publickey');
  const privatekey = get(item, 'privatekey');
  const port = get(item, 'port');

  return {
    ...(name && { name }),
    ...(type && { type }),
    ...(scope && { type }),
    ...(description && { description }),
    ...(groupid && { groupid }),

    ...(type &&
      type === '5' && {
        ...(parameters && { parameters }),
        ...(command && { command }),
        ...(timeout && { timeout })
      }),
    ...(type &&
      type === '0' && {
        ...(execute_on && { execute_on }),
        ...(command && { command })
      }),
    ...(type &&
      type === '2' && {
        ...(authtype && { authtype }),
        ...(authtype && authtype === '0'
          ? {
              ...(username && { username }),
              ...(password && { password }),
              ...(port && { port })
            }
          : {
              ...(username && { username }),
              ...(publickey && { publickey }),
              ...(privatekey && { privatekey }),
              ...(port && { port })
            }),
        ...(command && { command })
      }),
    ...(type &&
      type === '3' && {
        ...(username && { username }),
        ...(password && { password }),
        ...(port && { port }),
        ...(command && { command })
      }),
    ...(type &&
      type === '1' && {
        ...(command && { command })
      }),

    ...(scope &&
      (scope === '2' || scope === '4') && {
        ...(menu_path && { menu_path }),
        ...(usrgrpid && { usrgrpid }),
        ...(host_access && { host_access })
      })
  };
}

export function prepareScriptForEditDto(item: ScriptInterface) {
  const name = get(item, 'name');

  return {
    ...item,
    ...(name && { name })
  };
}

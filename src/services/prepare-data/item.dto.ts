import { ItemFormInterface, ItemInterface } from 'interfaces/api/item.interface';
import { get, isEmpty } from 'lodash';

export function prepareItemDto(item: ItemFormInterface) {
  const templateid = get(item, 'templateid');
  const name = get(item, 'name');
  const key_ = get(item, 'key_');
  const type = get(item, 'type');
  const value_type = get(item, 'value_type');
  const units = get(item, 'units');
  const delay = get(item, 'delay');

  const history = get(item, 'history_type') == '0' ? '90d' : get(item, 'history');
  const trends = get(item, 'trends_type') == '0' ? '365d' : get(item, 'trends');

  const inventory_link = get(item, 'inventory_link');

  const description = get(item, 'description');

  const status = get(item, 'status') === true ? '0' : '1';

  const tags = get(item, 'tags', []).filter(
    (tag: { tag: string; value: string }) => tag.tag !== '' && tag.value
  );

  //
  const authtype = get(item, 'authtype');
  const username = get(item, 'username');
  const password = get(item, 'password');
  const publickey = get(item, 'publickey');
  const privatekey = get(item, 'privatekey');

  const snmp_oid = get(item, 'snmp_oid');

  const trapper_hosts = get(item, 'trapper_hosts');

  const params = get(item, 'params');

  const ipmi_sensor = get(item, 'ipmi_sensor');

  const jmx_endpoint = get(item, 'jmx_endpoint');

  const timeout = get(item, 'timeout');

  const parameters = get(item, 'parameters', []).filter(
    (item: { name: string; value: string }) => item.name !== '' && item.value
  );

  return {
    ...(templateid && { templateid }),
    ...(name && { name }),
    ...(key_ && { key_ }),
    ...(value_type && { value_type }),
    ...(units && { units }),
    ...(history && { history }),
    ...(trends && { trends }),
    ...(inventory_link && { inventory_link }),
    ...(description && { description }),
    ...(status && { status }),
    ...(!isEmpty(tags) && { tags }),

    ...(delay && (type !== '17' || 1) && { delay }),

    ...(type && {
      type,
      ...(type === '3' && {
        ...(username && { username }),
        ...(password && { password })
      }),
      ...(type === '20' && {
        ...(snmp_oid && { snmp_oid })
      }),
      ...(type === '2' && {
        ...(trapper_hosts && { trapper_hosts })
      }),
      ...(type === '11' && {
        ...(username && { username }),
        ...(password && { password }),
        ...(params && { params })
      }),
      ...(type === '12' && {
        ...(ipmi_sensor && { ipmi_sensor })
      }),
      ...(type === '13' && {
        ...(authtype === '0' && {
          ...(authtype && { authtype }),
          ...(username && { username }),
          ...(password && { password })
        }),
        ...(authtype === '1' && {
          ...(authtype && { authtype }),
          ...(username && { username }),
          ...(password && { password }),
          ...(publickey && { publickey }),
          ...(privatekey && { privatekey })
        })
      }),
      ...(type === '14' && {
        ...(username && { username }),
        ...(password && { password }),
        ...(params && { params })
      }),
      ...(type === '16' && {
        ...(username && { username }),
        ...(password && { password }),
        ...(jmx_endpoint && { jmx_endpoint })
      }),
      ...(type === '15' && {
        ...(params && { params })
      }),
      ...(type === '21' && {
        ...(parameters && { parameters }),
        ...(params && { params }),
        ...(timeout && { timeout })
      })
    })
  };
}

export function prepareItemForEditDto(item: ItemInterface) {
  const host = get(item, 'host');

  return {
    ...(host && { host }),

    tls_connect: get(item, 'tls_connect', '1'),
    tls_accept:
      get(item, 'tls_accept', '') === '7'
        ? ['1', '2', '4']
        : get(item, 'tls_accept', '') === '3'
          ? ['1', '2']
          : get(item, 'tls_accept', '') === '5'
            ? ['1', '4']
            : get(item, 'tls_accept', '') === '6'
              ? ['2', '4']
              : get(item, 'tls_accept', '') === '1'
                ? ['1']
                : get(item, 'tls_accept', '') === '2'
                  ? ['2']
                  : get(item, 'tls_accept', '') === '4'
                    ? ['4']
                    : [],
    ...item
  };
}

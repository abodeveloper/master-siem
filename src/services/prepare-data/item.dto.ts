import { ItemFormInterface, ItemInterface } from 'interfaces/api/item.interface';
import { get, isEmpty } from 'lodash';

export function prepareItemDto(item: ItemFormInterface) {
  const hostid = get(item, 'hostid');
  const name = get(item, 'name');
  const key_ = get(item, 'key_');
  const type = get(item, 'type');
  const interfaceid = get(item, 'interfaceid');
  const value_type = get(item, 'value_type');
  const units = get(item, 'units');
  const delay = get(item, 'delay');

  const history = get(item, 'history_type') == '0' ? '90d' : get(item, 'history');
  const trends = get(item, 'trends_type') == '0' ? '365d' : get(item, 'trends');

  const inventory_link = get(item, 'inventory_link');

  const logtimefmt = get(item, 'logtimefmt');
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

  // 19 HTTP agent
  const url = get(item, 'url');
  const query_fields = get(item, 'query_fields', []).filter(
    (item: { name: string; value: string }) => item.name !== '' && item.value
  );
  const request_method = get(item, 'request_method');
  const post_type = get(item, 'post_type');
  const posts = get(item, 'posts');
  // const headers = get(item, 'headers', []).filter(
  //   (item: { name: string; value: string }) => item.name !== '' && item.value
  // );

  const headersArray = get(item, 'headers', []).filter(
    (h: { name: string; value: string }) => h.name && h.value
  );

  const headers =
    headersArray.length > 0
      ? headersArray.reduce(
          (acc: Record<string, string>, curr) => ({
            ...acc,
            [curr.name]: curr.value
          }),
          {}
        )
      : {};

  const status_codes = get(item, 'status_codes');
  const follow_redirects = get(item, 'follow_redirects') === true ? '1' : '0';
  const retrieve_mode = get(item, 'retrieve_mode');
  const output_format = get(item, 'output_format') === true ? '1' : '0';
  const http_proxy = get(item, 'http_proxy');
  const verify_peer = get(item, 'verify_peer') === true ? '1' : '0';
  const verify_host = get(item, 'verify_host') === true ? '1' : '0';
  const allow_traps = get(item, 'allow_traps') === true ? '1' : '0';
  const ssl_cert_file = get(item, 'ssl_cert_file');
  const ssl_key_file = get(item, 'ssl_key_file');
  const ssl_key_password = get(item, 'ssl_key_password');

  const ipmi_sensor = get(item, 'ipmi_sensor');

  const jmx_endpoint = get(item, 'jmx_endpoint');

  const timeout = get(item, 'timeout');
  const master_itemid = get(item, 'master_itemid');

  const parameters = get(item, 'parameters', []).filter(
    (item: { name: string; value: string }) => item.name !== '' && item.value
  );

  const preprocessing = get(item, 'preprocessing', []).map(
    (item: { name: string; value: string }) => {
      const type = String(get(item, 'type'));
      const on_fail = get(item, 'on_fail') === true ? '1' : '0';
      const error_handler = get(item, 'error_handler', '0');
      const error_handler_params = get(item, 'error_handler_params', '');

      const param1 = get(item, 'param1');
      const param2 = get(item, 'param2');
      const param3 = get(item, 'param3');
      switch (type) {
        // Regular expression
        case '5':
          return {
            ...(type && { type }),
            params: `${param1}\n${param2}`,
            ...(on_fail === '1'
              ? { on_fail, error_handler, error_handler_params }
              : { error_handler: '0', error_handler_params: '' })
          };
        //Replace
        case '25':
          return {
            ...(type && { type }),
            params: `${param1}\n${param2}`,
            ...(on_fail === '1'
              ? { on_fail, error_handler, error_handler_params }
              : { error_handler: '0', error_handler_params: '' })
          };
        // Trim, Right trim, Left trim
        case '4':
        case '2':
        case '3':
          return {
            ...(type && { type }),
            params: `${param1}`,
            ...(on_fail === '1'
              ? { on_fail, error_handler, error_handler_params }
              : { error_handler: '0', error_handler_params: '' })
          };
        // XML Xpath, JSONPath
        case '11':
        case '12':
          return {
            ...(type && { type }),
            params: `${param1}`,
            ...(on_fail === '1'
              ? { on_fail, error_handler, error_handler_params }
              : { error_handler: '0', error_handler_params: '' })
          };
        //CSV to JSON
        case '24':
          const with_header_row = param3 == true ? '1' : '0';
          return {
            ...(type && { type }),
            params: `${param1}\n${param2}\n${with_header_row}`,
            ...(on_fail === '1'
              ? { on_fail, error_handler, error_handler_params }
              : { error_handler: '0', error_handler_params: '' })
          };
        // XML to JSON
        case '27':
          return {
            ...(type && { type }),
            ...(on_fail === '1'
              ? { on_fail, error_handler, error_handler_params }
              : { error_handler: '0', error_handler_params: '' })
          };
        // Custom multiplier
        case '1':
          return {
            ...(type && { type }),
            params: `${param1}`,
            ...(on_fail === '1'
              ? { on_fail, error_handler, error_handler_params }
              : { error_handler: '0', error_handler_params: '' })
          };
        // Simple change, Change per second, Boolean to demical, Octal to demical, Hexadecimal to decimal
        case '9':
        case '10':
        case '6':
        case '7':
        case '8':
          return {
            ...(type && { type }),
            ...(on_fail === '1'
              ? { on_fail, error_handler, error_handler_params }
              : { error_handler: '0', error_handler_params: '' })
          };
        // Javascript
        case '21':
          return {
            ...(type && { type }),
            params: `${param1}`,
            ...(on_fail === '1'
              ? { on_fail, error_handler, error_handler_params }
              : { error_handler: '0', error_handler_params: '' })
          };
        // In range
        case '13':
          return {
            ...(type && { type }),
            params: `${param1}\n${param2}`,
            ...(on_fail === '1'
              ? { on_fail, error_handler, error_handler_params }
              : { error_handler: '0', error_handler_params: '' })
          };
        // Matches regular expression, Does not match regular expression, Check for error in JSON, // Check for error in XML
        case '14':
        case '15':
        case '16':
        case '17':
          return {
            ...(type && { type }),
            params: `${param1}`,
            ...(on_fail === '1'
              ? { on_fail, error_handler, error_handler_params }
              : { error_handler: '0', error_handler_params: '' })
          };
        // Check for error using regular expression
        case '18':
          return {
            ...(type && { type }),
            params: `${param1}\n${param2}`,
            ...(on_fail === '1'
              ? { on_fail, error_handler, error_handler_params }
              : { error_handler: '0', error_handler_params: '' })
          };
        // Check unsupported
        case '26':
          return {
            ...(type && { type }),
            ...(on_fail === '1'
              ? { on_fail, error_handler, error_handler_params }
              : { error_handler: '0', error_handler_params: '' })
          };
        // Discard unchanged
        case '19':
          return {
            ...(type && { type })
          };
        // Discard unchanged with heartbeat
        case '20':
          return {
            ...(type && { type }),
            params: `${param1}`
          };
        // Prometheus pattern
        case '22':
          return {
            ...(type && { type }),
            params: param2 === 'email' ? `${param1}\n${param2}\n${param3}` : `${param1}\n${param2}`,
            ...(on_fail === '1'
              ? { on_fail, error_handler, error_handler_params }
              : { error_handler: '0', error_handler_params: '' })
          };
        // Prometheus to JSON
        case '23':
          return {
            ...(type && { type }),
            params: `${param1}`,
            ...(on_fail === '1'
              ? { on_fail, error_handler, error_handler_params }
              : { error_handler: '0', error_handler_params: '' })
          };
      }
    }
  );

  return {
    ...(hostid && { hostid: hostid }),
    ...(name && { name }),
    ...(key_ && { key_ }),
    ...(interfaceid && { interfaceid }),

    ...(history && { history }),
    ...(trends && { trends }),
    ...(logtimefmt && { logtimefmt }),
    ...(description && { description }),
    ...(status && { status }),
    ...(!isEmpty(tags) && { tags }),
    ...(!isEmpty(preprocessing) && { preprocessing }),

    ...(delay && type !== '17' && type !== '18' && type !== '2' && { delay }),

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
      ...(type === '19' && {
        ...(url && { url }),
        ...(query_fields && { query_fields }),
        ...(request_method && { request_method }),
        ...(post_type && { post_type }),
        ...(posts && { posts }),
        ...(timeout && { timeout }),
        ...(headers && { headers }),
        ...(status_codes && { status_codes }),
        ...(follow_redirects && { follow_redirects }),
        ...(retrieve_mode && request_method != '3' && { retrieve_mode }),
        ...(output_format && { output_format }),
        ...(http_proxy && { http_proxy }),
        ...(authtype && {
          authtype,
          ...(authtype != '0' && {
            ...(username && { username }),
            ...(password && { password })
          })
        }),
        ...(verify_peer && { verify_peer }),
        ...(verify_host && { verify_host }),
        ...(ssl_cert_file && { ssl_cert_file }),
        ...(ssl_key_file && { ssl_key_file }),
        ...(ssl_key_password && { ssl_key_password }),
        ...(allow_traps && {
          allow_traps,
          ...(allow_traps == '1' && {
            ...(trapper_hosts && { trapper_hosts })
          })
        })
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
      }),
      ...(type === '18' && {
        ...(master_itemid && { master_itemid })
      })
    }),

    ...(value_type && {
      value_type,
      ...((value_type === '3' || value_type === '0') && {
        ...(units && { units }),
        ...(history && { history }),
        ...(trends && { trends }),
        ...(inventory_link && { inventory_link })
      }),
      ...(value_type === '1' && {
        ...(history && { history }),
        ...(inventory_link && { inventory_link })
      }),
      ...(value_type === '2' && {
        ...(history && { history }),
        ...(logtimefmt && { logtimefmt })
      }),
      ...(value_type === '4' && {
        ...(history && { history }),
        ...(inventory_link && { inventory_link })
      })
    })
  };
}

export function prepareItemForEditDto(item: ItemInterface) {
  const type = get(item, 'type');
  const inventory_link = get(item, 'inventory_link', '0');

  const history = get(item, 'history', '90d');
  const history_type = history === '90d' ? '0' : '1';
  const trends = get(item, 'trends', '365d');
  const trends_type = trends === '365d' ? '0' : '1';

  const status = get(item, 'status') == '0' ? true : false;

  const follow_redirects = get(item, 'follow_redirects') == '1' ? true : false;
  const output_format = get(item, 'output_format') == '1' ? true : false;
  const verify_peer = get(item, 'verify_peer') == '1' ? true : false;
  const verify_host = get(item, 'verify_host') == '1' ? true : false;
  const allow_traps = get(item, 'allow_traps') == '1' ? true : false;

  const preprocessing = get(item, 'preprocessing', []).map(
    (item: { name: string; value: string }) => {
      const type = String(get(item, 'type'));
      const params = get(item, 'params');

      const on_fail = get(item, 'error_handler') != '0' ? true : false;
      const error_handler = get(item, 'error_handler', '0');
      const error_handler_params = get(item, 'error_handler_params', '');

      const param1 = params;
      const param2 = params;
      let param3;

      if (type == '24') {
        let params = String(get(item, 'params')).split('\n');
        param3 = type == '24' ? (params[2] == '1' ? true : false) : params[2];
      }

      return {
        type,
        param1,
        param2,
        param3,
        on_fail,
        error_handler,
        error_handler_params
      };
    }
  );

  return {
    ...item,
    history,
    history_type,
    trends,
    trends_type,
    status,
    preprocessing,
    inventory_link,

    ...(type &&
      type == '19' && {
        follow_redirects,
        output_format,
        verify_peer,
        verify_host,
        allow_traps
      })
  };
}

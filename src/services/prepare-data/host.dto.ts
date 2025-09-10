import { HostFormInterface, HostInterface } from 'interfaces/api/host.interface';
import { get, isArray, isEmpty } from 'lodash';

export function prepareHostDto(item: HostFormInterface) {
  const macros = get(item, 'macros', []).map((item) => ({
    macro: item.macro,
    value: item.value,
    description: item.description,
    type: item.type
  }));

  const host = get(item, 'host', '');
  const name = get(item, 'name', '');

  const filterMacros =
    macros.filter(
      (macro: { macro: string; value: string }) => macro.macro !== '' || macro.value !== ''
    ).length > 0 // tag yoki value bo'sh bo'lmasligi kerak // faqat bo'sh emas elementlar qolsa
      ? macros.filter(
          (macro: { macro: string; value: string }) => macro.macro !== '' || macro.value !== ''
        ) // filtrlash
      : null;

  return {
    ...item,

    ...(!isEmpty(filterMacros) && {
      macros: filterMacros
    }),
    host,
    name: name ? name : host,
    groups: get(item, 'groups', []).map((item: string) => ({ groupid: item })),
    templates: get(item, 'templates', []).map((item: string) => ({ templateid: item })),
    description: get(item, 'description', ''),
    proxy_hostid: get(item, 'proxy_hostid', '0'),
    status: get(item, 'status', false) ? 0 : 1,
    enable_nmap_scan: get(item, 'enable_nmap_scan', false) ? 1 : 0,
    interfaces: get(item, 'interfaces', []).map((item: any) => {
      if (Number(item.type) !== 2) {
        return {
          ...item,
          type: Number(get(item, 'type', '')),
          ip: get(item, 'ip', ''),
          dns: get(item, 'dns', ''),
          port: get(item, 'port', ''),
          useip: Number(get(item, 'useip', '')),
          main: Number(get(item, 'main', ''))
        };
      } else {
        return {
          ...item,
          type: Number(get(item, 'type', '')),
          ip: get(item, 'ip', ''),
          dns: get(item, 'dns', ''),
          port: get(item, 'port', ''),
          useip: Number(get(item, 'useip', '')),
          main: Number(get(item, 'main', '')),
          details: {
            ...get(item, 'details', ''),
            bulk: get(item, 'details.bulk', '') == true ? 1 : 0
          }
        };
      }
    }),

    tls_accept: isArray(get(item, 'tls_accept', ''))
      ? get(item, 'tls_accept', '')
          ?.reduce((accumulator: number, currentValue: string) => {
            return accumulator + Number(currentValue);
          }, 0)
          .toString()
      : '1'
  };
}

export function prepareHostForEditDto(item: HostInterface) {
  return {
    //Host form
    host: get(item, 'host', ''),
    name: get(item, 'name', ''),
    groups: get(item, 'groups', []).map((item) => item.groupid),
    templates: get(item, 'parentTemplates', []).map((item) => item.templateid),
    description: get(item, 'description', ''),
    proxy_hostid: get(item, 'proxy_hostid', '0'),
    status: Number(get(item, 'status', 0)) === 1 ? false : true,
    enable_nmap_scan: Number(get(item, 'enable_nmap_scan', 0)) == 1 ? true : false,
    interfaces: get(item, 'interfaces', []).map((item: any) => ({
      ...item,
      details: {
        ...get(item, 'details', {}),
        bulk: Number(get(item, 'details.bulk', '')) === 1 ? true : false
      }
    })),

    //IPMI form
    ipmi_authtype: get(item, 'ipmi_authtype', '-1'),
    ipmi_password: get(item, 'ipmi_password', ''),
    ipmi_privilege: get(item, 'ipmi_privilege', ''),
    ipmi_username: get(item, 'ipmi_username', ''),

    // Tags form
    tags: get(item, 'tags', ''),

    // Macros form
    macros: get(item, 'macros', ''),
    show_inherited_macros: get(item, 'show_inherited_macros', '0'),

    // Inventory form
    inventory_mode: get(item, 'inventory_mode', '-1'),

    // Encryption form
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
    tls_issuer: get(item, 'tls_issuer', ''),
    tls_subject: get(item, 'tls_subject', ''),
    tls_psk_identity: get(item, 'tls_issuer', ''),
    tls_psk: get(item, 'tls_psk', '')
  };
}

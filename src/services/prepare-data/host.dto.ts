import { HostFormInterface, HostInterface } from 'interfaces/api/host.interface';
import { get } from 'lodash';

export function prepareHostDto(item: HostFormInterface) {
  return {
    host: get(item, 'host', ''),
    name: get(item, 'host', ''),
    groups: get(item, 'groups', []).map((item: string) => ({ groupid: item })),
    templates: get(item, 'templates', []).map((item: string) => ({ templateid: item })),
    description: get(item, 'description', ''),
    status: get(item, 'status', false) ? 0 : 1,
    interfaces: get(item, 'interfaces', []).map((item: any) => {
      if (Number(item.type) !== 2) {
        return {
          type: Number(get(item, 'type', '')),
          ip: get(item, 'ip', ''),
          dns: get(item, 'dns', ''),
          port: get(item, 'port', ''),
          useip: Number(get(item, 'useip', '')),
          main: Number(get(item, 'main', ''))
        };
      } else {
        return {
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
    })
  };
}

export function prepareHostForEditDto(item: HostInterface) {
  return {
    host: get(item, 'host', ''),
    name: get(item, 'name', ''),
    groups: get(item, 'groups', []).map((item) => item.groupid),
    templates: get(item, 'templates', []).map((item) => item.templateid),
    description: get(item, 'description', ''),
    status: Number(get(item, 'status', 0)) === 1 ? false : true,
    interfaces: get(item, 'interfaces', []).map((item) => ({
      ...item,
      details: {
        ...get(item, 'details', {}),
        bulk: Number(get(item, 'details.bulk', '')) === 1 ? true : false
      }
    }))
  };
}

import { HostFormInterface, HostInterface } from 'interfaces/api/host.interface';
import { get } from 'lodash';

export function prepareHostDto(item: HostFormInterface) {
  return {
    host: get(item, 'host', ''),
    name: get(item, 'name', ''),
    groups: get(item, 'groups', []).map((item: string) => ({ groupid: item })),
    templates: get(item, 'templates', []).map((item: string) => ({ template: item })),
    description: get(item, 'description', ''),
    status: get(item, 'status', false) ? 0 : 1
  };
}

export function prepareHostForEditDto(item: HostInterface) {
  return {
    host: get(item, 'host', ''),
    name: get(item, 'name', ''),
    groups: get(item, 'groups', []).map((item) => item.groupid),
    templates: get(item, 'templates', []).map((item) => item.templateid),
    description: get(item, 'description', ''),
    status: Number(get(item, 'status', 0)) === 1 ? false : true
  };
}

import { DiscoveryRuleInterface } from 'interfaces/api/discovery-rule.interface';
import { get, isEmpty } from 'lodash';

export function prepareDiscoveryRuleDto(item: DiscoveryRuleInterface) {
  const proxy_hostid = get(item, 'proxy_hostid');
  const name = get(item, 'name');
  const iprange = get(item, 'iprange');
  const delay = get(item, 'delay');
  const status = get(item, 'status');
  const dchecks = get(item, 'dchecks');

  return {
    ...(proxy_hostid && { proxy_hostid }),
    ...(name && { name }),
    ...(iprange && { iprange }),
    ...(delay && { delay }),
    ...(dchecks && { dchecks }),
    ...(typeof status === 'boolean' && { status: status ? 0 : 1 })
  };
}

export function prepareDiscoveryRuleForEditDto(item: DiscoveryRuleInterface) {
  const proxy_hostid = get(item, 'proxy_hostid');
  const iprange = get(item, 'iprange');
  const delay = get(item, 'delay');
  const name = get(item, 'name');
  const status = get(item, 'status');
  const dchecks = get(item, 'dchecks', []);

  return {
    ...(proxy_hostid && { proxy_hostid }),
    ...(iprange && { iprange }),
    ...(delay && { delay }),
    ...(name && { name }),
    ...(status !== undefined && { status: status == 0 ? true : false }),
    ...(!isEmpty(dchecks) && { dchecks })
  };
}

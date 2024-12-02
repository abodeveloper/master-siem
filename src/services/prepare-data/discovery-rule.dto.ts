import { DiscoveryRuleInterface } from 'interfaces/api/discovery-rule.interface';
import { get, isEmpty } from 'lodash';

export function prepareDiscoveryRuleDto(item: DiscoveryRuleInterface) {
  const proxy_hostid = get(item, 'proxy_hostid');
  const name = get(item, 'name');
  const iprange = get(item, 'iprange');
  const delay = get(item, 'delay');
  const status = get(item, 'status');
  const dchecks = get(item, 'dchecks');

  const mappedDchecks = dchecks?.map((check: any) => {
    const type = get(check, 'type');
    const ports = get(check, 'ports');
    const key_ = get(check, 'key_');

    const snmp_community = get(check, 'snmp_community');
    const snmpv3_contextname = get(check, 'snmpv3_contextname');
    const snmpv3_securityname = get(check, 'snmpv3_securityname');
    const snmpv3_securitylevel = get(check, 'snmpv3_securitylevel');

    const snmpv3_authprotocol = get(check, 'snmpv3_authprotocol');
    const snmpv3_authpassphrase = get(check, 'snmpv3_authpassphrase');
    const snmpv3_privprotocol = get(check, 'snmpv3_privprotocol');
    const snmpv3_privpassphrase = get(check, 'snmpv3_privpassphrase');

    return {
      ...(type && { type }),
      ...((type === '0' ||
        type === '1' ||
        type === '2' ||
        type === '3' ||
        type === '4' ||
        type === '5' ||
        type === '6' ||
        type === '7' ||
        type === '8' ||
        type === '14' ||
        type === '15') && {
        ...(ports && { ports })
      }),
      ...(type === '9' && {
        ...(ports && { ports }),
        ...(key_ && { key_ })
      }),
      ...((type === '10' || type === '11') && {
        ...(ports && { ports }),
        ...(key_ && { key_ }),
        ...(snmp_community && { snmp_community })
      }),
      ...(type === '13' && {
        ...(ports && { ports }),
        ...(key_ && { key_ }),
        ...(snmpv3_contextname && { snmpv3_contextname }),
        ...(snmpv3_securityname && { snmpv3_securityname }),
        ...(snmpv3_securitylevel && {
          snmpv3_securitylevel,
          ...(snmpv3_securitylevel === '1' && {
            ...(snmpv3_authprotocol && { snmpv3_authprotocol }),
            ...(snmpv3_authpassphrase && { snmpv3_authpassphrase })
          }),
          ...(snmpv3_securitylevel === '2' && {
            ...(snmpv3_authprotocol && { snmpv3_authprotocol }),
            ...(snmpv3_authpassphrase && { snmpv3_authpassphrase }),
            ...(snmpv3_privprotocol && { snmpv3_privprotocol }),
            ...(snmpv3_privpassphrase && { snmpv3_privpassphrase })
          })
        })
      })
    };
  });

  return {
    ...(proxy_hostid && { proxy_hostid }),
    ...(name && { name }),
    ...(iprange && { iprange }),
    ...(delay && { delay }),
    ...(mappedDchecks && { dchecks: mappedDchecks }),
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

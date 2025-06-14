import { TopologyFormInterface, TopologyInterface } from "interfaces/api/topology.interface";
import { get } from "lodash";

export function prepareTopologyDto(item: TopologyFormInterface) {
  const ip = get(item, 'ip');
  const host_ip = get(item, 'host_ip');
  const ip_range = get(item, 'ip_range');
  return {
    ...(ip && { ip }),
    ...(host_ip && { host_ip }),
    ...(ip_range && { ip_range }),
  };
}

export function prepareTopologyForEditDto(item: TopologyInterface) {
  const ip = get(item, 'ip');
  const host_ip = get(item, 'host_ip');
  const ip_range = get(item, 'ip_range');

  return {
    ...(ip && { ip }),
    ...(host_ip && { host_ip }),
    ...(ip_range && { ip_range })
  };
}

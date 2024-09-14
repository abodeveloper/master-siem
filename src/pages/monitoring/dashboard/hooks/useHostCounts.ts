import { HostMethods } from 'api/Methods';
import useOptions from 'hooks/api/useOptions';
import { useMemo } from 'react';

enum HostTypeEnum {
  HOST = 0,
  AGENT = 1,
  SNMP = 2,
  IPMI = 3,
  JMX = 3,
  OTHER = 4
}

const prepareData = (hosts: any[]) => {
  const output = {
    host: hosts.length,
    agent: 0,
    snmp: 0,
    ipmi: 0,
    jmx: 0,
    other: 0
  };

  hosts.forEach((host) => {
    if (host.interfaces.length === 0) {
      output.other += 1;
    }

    switch (parseInt(host.interfaces?.[0]?.type, 10)) {
      case HostTypeEnum.AGENT:
        output.agent = output.agent + 1;
        break;
      case HostTypeEnum.SNMP:
        output.snmp += 1;
        break;
      case HostTypeEnum.IPMI:
        output.ipmi += 1;
        break;
      case HostTypeEnum.JMX:
        output.jmx += 1;
        break;
      default:
        break;
    }
  });

  return output;
};

const useHostCounts = () => {
  const {
    data,
    isSuccess,
    loading: isLoading
  } = useOptions({
    method: HostMethods.hostGet,
    params: { output: 'hostid', selectInterfaces: ['type'] }
  });

  const preparedData = useMemo(
    () => prepareData(isSuccess ? (data as unknown as any[]) : []),
    [isSuccess, data]
  );

  return {
    data: preparedData,
    isSuccess,
    isLoading
  };
};

export default useHostCounts;

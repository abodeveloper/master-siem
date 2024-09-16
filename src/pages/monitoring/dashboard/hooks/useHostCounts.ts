import { HostMethods } from 'api/Methods';
import useOptions from 'hooks/api/useOptions';
import { useMemo } from 'react';

enum HostTypeEnum {
  AGENT = 1,
  SNMP = 2,
  IPMI = 3,
  JMX = 4
}

const prepareData = (hosts: any[]) => {
  const output = {
    host: hosts.length,
    active_host: hosts.filter((item) => item.status === '0').length,
    agent: 0,
    snmp: 0,
    ipmi: 0,
    jmx: 0
  };

  hosts.forEach((host) => {
    host.interfaces.forEach((iface: any) => {
      switch (parseInt(iface.type, 10)) {
        case HostTypeEnum.AGENT:
          output.agent += 1;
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
      }
    });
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
    params: { output: ['hostid', 'status'], selectInterfaces: ['type'] }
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

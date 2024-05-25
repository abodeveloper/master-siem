import ApiService from 'api/ApiService';
import { HostGroupMethods } from 'api/Methods';
import { isArray } from 'lodash';
import { useMemo } from 'react';
import { useQuery } from 'react-query';

type UseHostGroupsProps = {
  params?: object;
};

type HostGroup = {
  name: string;
  groupid: string;
};

type UseHostGroupsResult = {
  hostGroupsData: HostGroup[];
  hostGroupsLoading: boolean;
  hostGroupsError: boolean;
  hostGroupsOptions: { label: string; value: string }[];
};

const useHostGroups = (
  { params }: UseHostGroupsProps = { params: { output: ['name', 'groupid'] } }
): UseHostGroupsResult => {
  const {
    data = [],
    isLoading,
    isError,
    isFetching,
    refetch,
    isRefetching,
    ...rest
  } = useQuery({
    queryKey: ['host-groups', params],
    queryFn: () => ApiService.AnyRequest(HostGroupMethods.hostGroupGet, { ...(params || {}) }),
    select: (response) => response || []
  });

  const hostGroupsData: HostGroup[] = useMemo(() => {
    return !isArray(data)
      ? []
      : data.map((item: HostGroup) => ({
          name: item.name,
          groupid: item.groupid
        }));
  }, [data]);

  const hostGroupsOptions = useMemo(
    () =>
      hostGroupsData.map((option) => ({
        label: option.name,
        value: option.groupid
      })),
    [hostGroupsData]
  );

  return {
    hostGroupsData,
    hostGroupsLoading: isLoading,
    hostGroupsError: isError,
    hostGroupsOptions,
    ...rest
  };
};

export default useHostGroups;

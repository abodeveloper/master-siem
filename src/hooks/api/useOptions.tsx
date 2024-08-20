import ApiService from 'api/ApiService';
import { useMemo } from 'react';
import { useQuery } from 'react-query';

type UseOptionsProps = {
  method: string; // API method
  params?: object;
  options?: { label: string; value: string }; // options object containing label and value keys
};

type Option = {
  [key: string]: any; // Generic type for API response
};

type UseOptionsResult = {
  data: Option[];
  loading: boolean;
  error: boolean;
  options: { label: string; value: string }[];
};

const useOptions = ({
  method,
  params = {},
  options: { label, value }
}: UseOptionsProps): UseOptionsResult => {
  const {
    data = [],
    isLoading,
    isError,
    ...rest
  } = useQuery({
    queryKey: [method, params],
    queryFn: () => ApiService.AnyRequest(method, { ...(params || {}) }),
    select: (response: any) => {
      // Ensure that response is in the expected format
      return Array.isArray(response) ? response : [];
    }
  });

  const formattedOptions = useMemo(
    () =>
      data.map((item: Option) => ({
        label: item[label] || '',
        value: item[value] || ''
      })),
    [data, label, value]
  );

  return {
    data,
    loading: isLoading,
    //@ts-ignore
    error: isError, // Ensure this is a boolean
    options: formattedOptions,
    // Only include non-conflicting properties from rest
    ...rest
  };
};

export default useOptions;

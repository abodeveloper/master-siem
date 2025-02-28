import ApiService from 'api/ApiService';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useQuery } from 'react-query';

type UseOptionsProps = {
  method: string; // API method
  params?: object;
  options?: { label: string; value: string }; // options object containing label and value keys
  enabled?: boolean; // enabled parametri
};

type Option = {
  [key: string]: any; // Generic type for API response
};

type UseOptionsResult = {
  data: Option[];
  loading: boolean;
  error: boolean;
  isSuccess: boolean;
  isFetching: boolean;
  options?: { label: string; value: string }[];
};

const useOptions = ({
  method,
  params = {},
  options,
  enabled = true // Boshlang'ich holatda true
}: UseOptionsProps): UseOptionsResult => {
  const {
    data = [],
    isLoading,
    isError,
    isSuccess,
    isFetching,
    ...rest
  } = useQuery({
    queryKey: [method, params],
    queryFn: () => ApiService.AnyRequest(method, { ...(params || {}) }),
    select: (response: any) => {
      // Return the response as is if it's an object or an array
      if (Array.isArray(response) || (typeof response === 'object' && response !== null)) {
        return response;
      }
      // Default to an empty array if response is neither object nor array
      return [];
    },
    enabled // enabled parametri
  });

  const formattedOptions = useMemo(() => {
    if (options) {
      const { label, value } = options;
      return data.map((item: Option) => ({
        data: { ...item },
        label: get(item, label, ''), // get() orqali label qiymatini olish
        value: get(item, value, '') // get() orqali value qiymatini olish
      }));
    }
    return [];
  }, [data, options]);

  return {
    data,
    loading: isLoading,
    isFetching: isFetching,
    //@ts-ignore
    error: isError,
    isSuccess: isSuccess,
    options: options ? formattedOptions : undefined, // return options if provided
    ...rest
  };
};

export default useOptions;

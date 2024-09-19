import useOptions from 'hooks/api/useOptions';

const useTopHostsByProblems = () => {
  const {
    data,
    isSuccess,
    loading: isLoading
  } = useOptions({
    method: 'chart.host_by_problems',
    params: { limit: 10 }
  });

  return {
    data,
    isSuccess,
    isLoading
  };
};

export default useTopHostsByProblems;

import ApiService from 'api/ApiService';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import CustomModalConfirm from 'components/molecules/custom-modal-confirm/CustomModalConfirm';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery } from 'react-query';
import toast from 'services/notification/toast';

const DatabaseBackupList = () => {
  const { t } = useTranslation();

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery({
    queryKey: ['system-information'],
    queryFn: () => ApiService.AnyRequest('backup-database.list', { output: 'extend' }),
    select: (response) => {
      return response;
    }
  });

  const handleSuccess = () => {
    refetch();
    toast
      .setMessage(t('Done successfully', { ns: 'common' }))
      .setDesc('')
      .success();
  };

  const deleteMutate = useMutation({
    mutationFn: (file: string) => ApiService.AnyRequest('backup-database.delete', { file: file }),
    mutationKey: ['delete-backup'],
    onSuccess: () => {
      handleSuccess();
    },
    onError: (error: any) => {
      console.log(error);
    }
  });

  const handleDelete = (file: string) => {
    deleteMutate.mutate(file);
  };

  const DATA_COLUMNS = [
    {
      title: t('Date Time', { ns: 'configuration' }),
      dataIndex: 'crated_at'
    },
    {
      title: t('File', { ns: 'configuration' }),
      dataIndex: 'file'
    },
    {
      title: t('Size', { ns: 'configuration' }),
      dataIndex: 'size',
      render: (size: number) => {
        function formatBytes(bytes: number) {
          if (bytes < 0) return 'Invalid input';

          const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
          if (bytes === 0) return '0 Bytes';

          const i = Math.floor(Math.log(bytes) / Math.log(1024));
          return (bytes / Math.pow(1024, i)).toFixed(2) + ' ' + sizes[i];
        }

        return <>{formatBytes(size)}</>;
      }
    },
    {
      title: t('Actions', { ns: 'configuration' }),
      dataIndex: 'file',
      render: (file: string) => (
        <>
          <CustomModalConfirm
            isLoading={deleteMutate.isLoading}
            isSuccess={deleteMutate.isSuccess}
            trigger={<CustomButton danger>{t('Delete', { ns: 'common' })}</CustomButton>}
            onOk={() => handleDelete(file)}
            content={String(t('Delete backup ?', { ns: 'common' }))}
          />
        </>
      )
    }
  ];

  return (
    <CustomDataTable
      rowKey={'file'}
      columns={DATA_COLUMNS}
      dataSource={data}
      loading={isLoading || isRefetching}
    />
  );
};

export default DatabaseBackupList;

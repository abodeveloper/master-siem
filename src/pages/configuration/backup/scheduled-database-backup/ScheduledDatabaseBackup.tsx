import ApiService from 'api/ApiService';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import { get } from 'lodash';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery } from 'react-query';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import UpdateForm from './forms/UpdateForm';

export function prepareSettingsForEditDto(item: any) {
  return {
    days: get(item, 'days', ''),
    hours: get(item, 'hours', ''),
    file_type: get(item, 'file_type', ''),
    is_active: get(item, 'is_active', ''),
    sync_enabled: get(item, 'sync_enabled', ''),
    sync_config: get(item, 'sync_config', '')
  };
}

const ScheduledDatabaseBackup = () => {
  const { t } = useTranslation();

  const updateElementState = useQuery({
    queryKey: ['backup-settings'],
    queryFn: () => ApiService.AnyRequest('backup-database.get_settings', { output: 'extend' }),
    select: (response) => {
      return response;
    }
  });

  const mutationUpdate = useMutation({
    mutationFn: (values: any) =>
      ApiService.AnyRequest('backup-database.post_settings', { ...values }),
    onSuccess: async () => {
      scrollToTop();
      updateElementState.refetch();
      handleSuccessNotification(t('Updated !') as string);
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  

  const handleSubmit = async (values: any) => {
    const { ...rest } = values;
    await mutationUpdate.mutateAsync(rest);
  };

  return (
    <>
      <FormWrapper isError={updateElementState.isError} isLoading={updateElementState.isLoading}>
        <UpdateForm
          handleSubmit={handleSubmit}
          defaultValues={prepareSettingsForEditDto({ ...get(updateElementState, 'data', {}) })}
          actionLoading={mutationUpdate.isLoading}
        />
      </FormWrapper>
    </>
  );
};

export default ScheduledDatabaseBackup;

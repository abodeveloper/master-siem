import { Flex } from 'antd';
import ApiService from 'api/ApiService';
import { MaintenanceMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomModalConfirm from 'components/molecules/custom-modal-confirm/CustomModalConfirm';
import { isEmpty } from 'lodash';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { QueryObserverResult, RefetchOptions, RefetchQueryFilters, useMutation } from 'react-query';
import toast from 'services/notification/toast';

export const useFooterElements = (
  selectedRowKeys: React.Key[],
  setSelectedRowKeys: (keys: React.Key[]) => void,
  refetch: <TPageData>(
    options?: RefetchOptions & RefetchQueryFilters<TPageData>
  ) => Promise<QueryObserverResult<{ data: {}; pagination: {} }, unknown>>
) => {
  const { t } = useTranslation();

  const handleSuccess = () => {
    refetch();
    setSelectedRowKeys([]);
    toast
      .setMessage(t('Done successfully', { ns: 'common' }))
      .setDesc('')
      .success();
  };

  const deleteMutate = useMutation({
    mutationFn: () =>
      ApiService.AnyRequest(MaintenanceMethods.maintenanceDelete, [...selectedRowKeys]),
    mutationKey: ['delete-maintetance'],
    onSuccess: () => {
      handleSuccess();
    },
    onError: (error: any) => {
      console.log(error);
    }
  });

  const handleDelete = () => {
    deleteMutate.mutate();
  };

  const FOOTER_ELEMENTS = (
    <Flex align="center" gap="middle">
      <CustomModalConfirm
        isLoading={deleteMutate.isLoading}
        isSuccess={deleteMutate.isSuccess}
        trigger={
          <CustomButton danger disabled={isEmpty(selectedRowKeys)}>
            {t('Delete', { ns: 'common' })}
          </CustomButton>
        }
        onOk={() => handleDelete()}
        content={String(t('Delete selected maintenance ?', { ns: 'common' }))}
      />
    </Flex>
  );

  return FOOTER_ELEMENTS;
};

export default useFooterElements;

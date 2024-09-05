import { Flex } from 'antd';
import ApiService from 'api/ApiService';
import { UserMethods } from 'api/Methods';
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

  const unblockMutate = useMutation({
    mutationFn: () =>
      ApiService.AnyRequest(
        'user.unblock',
        selectedRowKeys.map((item) => item)
      ),
    mutationKey: ['unblock-users'],
    onSuccess: () => {
      handleSuccess();
    },
    onError: (error: any) => {
      console.log(error);
    }
  });

  const deleteMutate = useMutation({
    mutationFn: () => ApiService.AnyRequest(UserMethods.userDelete, [...selectedRowKeys]),
    mutationKey: ['delete-users'],
    onSuccess: () => {
      handleSuccess();
    },
    onError: (error: any) => {
      console.log(error);
    }
  });

  const handleDisabled = () => {
    unblockMutate.mutate();
  };

  const handleDelete = () => {
    deleteMutate.mutate();
  };

  const FOOTER_ELEMENTS = (
    <Flex align="center" gap="middle">
      <CustomModalConfirm
        isLoading={unblockMutate.isLoading}
        isSuccess={unblockMutate.isSuccess}
        trigger={
          <CustomButton disabled={isEmpty(selectedRowKeys)}>
            {t('Unblock', { ns: 'common' })}
          </CustomButton>
        }
        onOk={() => handleDisabled()}
        content={String(t('Unblock selected users ?', { ns: 'common' }))}
      />
      <CustomModalConfirm
        isLoading={deleteMutate.isLoading}
        isSuccess={deleteMutate.isSuccess}
        trigger={
          <CustomButton danger disabled={isEmpty(selectedRowKeys)}>
            {t('Delete', { ns: 'common' })}
          </CustomButton>
        }
        onOk={() => handleDelete()}
        content={String(t('Delete selected users ?', { ns: 'common' }))}
      />
    </Flex>
  );

  return FOOTER_ELEMENTS;
};

export default useFooterElements;

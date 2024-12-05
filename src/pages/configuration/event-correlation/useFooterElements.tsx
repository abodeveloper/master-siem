import { Flex } from 'antd';
import ApiService from 'api/ApiService';
import { EventCorrelationMethods } from 'api/Methods';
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

  const enabledMutate = useMutation({
    mutationFn: () =>
      ApiService.AnyRequest(
        EventCorrelationMethods.eventCorrelationUpdate,
        selectedRowKeys.map((item) => ({ correlationid: item, status: 0 }))
      ),
    mutationKey: ['enabled-correlation'],
    onSuccess: () => {
      handleSuccess();
    },
    onError: (error: any) => {
      console.log(error);
    }
  });

  const disabeldMutate = useMutation({
    mutationFn: () =>
      ApiService.AnyRequest(
        EventCorrelationMethods.eventCorrelationUpdate,
        selectedRowKeys.map((item) => ({ correlationid: item, status: 1 }))
      ),
    mutationKey: ['disabled-correlation'],
    onSuccess: () => {
      handleSuccess();
    },
    onError: (error: any) => {
      console.log(error);
    }
  });

  const deleteMutate = useMutation({
    mutationFn: () =>
      ApiService.AnyRequest(EventCorrelationMethods.eventCorrelationDelete, [...selectedRowKeys]),
    mutationKey: ['delete-correlation'],
    onSuccess: () => {
      handleSuccess();
    },
    onError: (error: any) => {
      console.log(error);
    }
  });

  const handleEnabled = () => {
    enabledMutate.mutate();
  };

  const handleDisabled = () => {
    disabeldMutate.mutate();
  };

  const handleDelete = () => {
    deleteMutate.mutate();
  };

  const FOOTER_ELEMENTS = (
    <Flex align="center" gap="middle">
      <CustomModalConfirm
        isLoading={enabledMutate.isLoading}
        isSuccess={enabledMutate.isSuccess}
        trigger={
          <CustomButton disabled={isEmpty(selectedRowKeys)}>
            {t('Enabled', { ns: 'common' })}
          </CustomButton>
        }
        onOk={() => handleEnabled()}
        content={String(t('Enable selected correlation ?', { ns: 'common' }))}
      />
      <CustomModalConfirm
        isLoading={disabeldMutate.isLoading}
        isSuccess={disabeldMutate.isSuccess}
        trigger={
          <CustomButton disabled={isEmpty(selectedRowKeys)}>
            {t('Disabled', { ns: 'common' })}
          </CustomButton>
        }
        onOk={() => handleDisabled()}
        content={String(t('Disable selected correlation ?', { ns: 'common' }))}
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
        content={String(t('Delete selected correlation ?', { ns: 'common' }))}
      />
    </Flex>
  );

  return FOOTER_ELEMENTS;
};

export default useFooterElements;

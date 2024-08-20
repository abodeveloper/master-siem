import { Flex } from 'antd';
import ApiService from 'api/ApiService';
import { ScheduledReportsMethods } from 'api/Methods';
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
        ScheduledReportsMethods.scheduleReportUpdate,
        selectedRowKeys.map((item) => ({ reportid: item, status: 1 }))
      ),
    mutationKey: ['enabled-scheduled-report'],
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
        ScheduledReportsMethods.scheduleReportUpdate,
        selectedRowKeys.map((item) => ({ reportid: item, status: 0 }))
      ),
    mutationKey: ['disabled-scheduled-report'],
    onSuccess: () => {
      handleSuccess();
    },
    onError: (error: any) => {
      console.log(error);
    }
  });

  const deleteMutate = useMutation({
    mutationFn: () =>
      ApiService.AnyRequest(ScheduledReportsMethods.scheduleReportDelete, [...selectedRowKeys]),
    mutationKey: ['delete-scheduled-report'],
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
        content={String(t('Enable selected scheduled report ?', { ns: 'common' }))}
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
        content={String(t('Disable selected scheduled report ?', { ns: 'common' }))}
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
        content={String(t('Delete selected scheduled report ?', { ns: 'common' }))}
      />
    </Flex>
  );

  return FOOTER_ELEMENTS;
};

export default useFooterElements;

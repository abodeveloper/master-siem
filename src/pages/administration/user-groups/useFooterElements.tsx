import { Flex } from 'antd';
import ApiService from 'api/ApiService';
import { UserGroupMethods } from 'api/Methods';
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
        UserGroupMethods.userGroupUpdate,
        selectedRowKeys.map((item) => ({ usrgrpid: item, users_status: 0 }))
      ),
    mutationKey: ['enabled-user-groups'],
    onSuccess: () => {
      handleSuccess();
    },
    onError: (error: any) => {
      console.log(error);
    }
  });

  const enableDebugModedMutate = useMutation({
    mutationFn: () =>
      ApiService.AnyRequest(
        UserGroupMethods.userGroupUpdate,
        selectedRowKeys.map((item) => ({ usrgrpid: item, debug_mode: 1 }))
      ),
    mutationKey: ['enabled-debug-mode-user-groups'],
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
        UserGroupMethods.userGroupUpdate,
        selectedRowKeys.map((item) => ({ usrgrpid: item, users_status: 1 }))
      ),
    mutationKey: ['disabled-user-groups'],
    onSuccess: () => {
      handleSuccess();
    },
    onError: (error: any) => {
      console.log(error);
    }
  });

  const disableDebugModedMutate = useMutation({
    mutationFn: () =>
      ApiService.AnyRequest(
        UserGroupMethods.userGroupUpdate,
        selectedRowKeys.map((item) => ({ usrgrpid: item, debug_mode: 0 }))
      ),
    mutationKey: ['enabled-debug-mode-user-groups'],
    onSuccess: () => {
      handleSuccess();
    },
    onError: (error: any) => {
      console.log(error);
    }
  });

  const deleteMutate = useMutation({
    mutationFn: () => ApiService.AnyRequest(UserGroupMethods.userGroupDelete, [...selectedRowKeys]),
    mutationKey: ['delete-user-groups'],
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

  const handleEnabledDebugMode = () => {
    enableDebugModedMutate.mutate();
  };

  const handleDisabledDebugMode = () => {
    disableDebugModedMutate.mutate();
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
        content={String(t('Enable selected user groups ?', { ns: 'common' }))}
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
        content={String(t('Disable selected user groups ?', { ns: 'common' }))}
      />
      <CustomModalConfirm
        isLoading={enableDebugModedMutate.isLoading}
        isSuccess={enableDebugModedMutate.isSuccess}
        trigger={
          <CustomButton disabled={isEmpty(selectedRowKeys)}>
            {t('Enabled debug mode', { ns: 'common' })}
          </CustomButton>
        }
        onOk={() => handleEnabledDebugMode()}
        content={String(t('Enable debug mode selected user groups ?', { ns: 'common' }))}
      />
      <CustomModalConfirm
        isLoading={disableDebugModedMutate.isLoading}
        isSuccess={disableDebugModedMutate.isSuccess}
        trigger={
          <CustomButton disabled={isEmpty(selectedRowKeys)}>
            {t('Disabled debug mode', { ns: 'common' })}
          </CustomButton>
        }
        onOk={() => handleDisabledDebugMode()}
        content={String(t('Disable debug mode selected user groups ?', { ns: 'common' }))}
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
        content={String(t('Delete selected user groups ?', { ns: 'common' }))}
      />
    </Flex>
  );

  return FOOTER_ELEMENTS;
};

export default useFooterElements;

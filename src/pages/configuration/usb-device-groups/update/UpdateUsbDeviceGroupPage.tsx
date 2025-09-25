import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomModalConfirm from 'components/molecules/custom-modal-confirm/CustomModalConfirm';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import { DiscoveryRuleFormInterface } from 'interfaces/api/discovery-rule.interface';
import { get } from 'lodash';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery } from 'react-query';
import { useNavigate, useParams } from 'react-router-dom';
import {
  prepareUsbDeviceGroupForEditDto
} from 'services/prepare-data/usb-device-group.dto';
import styled from 'styled-components';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import { useDetailBreadcrumbItems } from '../breadcrumbs/useDetailBreadcrumbItems';
import MainHostForm from '../forms/MainForm';

const StyledPage = styled.div``;

const UpdateUsbDeviceGroupPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isClone, setIsClone] = useState<boolean>(false);
  const [formReset, setFormReset] = useState<(() => void) | null>(null);

  const { id } = useParams();

  const updateElementState = useQuery({
    queryKey: ['device-group-one', id],
    queryFn: () =>
      ApiService.AnyRequest('usbdevice.viewusbdevicegroup', {
        id: id
      })
  });

  const mutationDelete = useMutation({
    mutationFn: (value: string | number | undefined) =>
      ApiService.AnyRequest('usbdevice.deleteusbdevicegroup', { groupids: [value] }),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('USB device group deleted !') as string);
      navigate('/configuration/usb-device-groups');
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleDelete = async () => {
    await mutationDelete.mutateAsync(id);
  };

  const mutationClone = useMutation({
    mutationFn: (values: any) => ApiService.AnyRequest('usbdevice.createusbdevicegroup', values),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('USB device group created !') as string);
      navigate('/configuration/usb-device-groups');
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const mutationUpdate = useMutation({
    mutationFn: (values: any) =>
      ApiService.AnyRequest('usbdevice.updateusbdevicegroup', {
        id: id,
        ...values
      }),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('USB device group updated !') as string);
      navigate('/configuration/usb-device-groups');
      // if (formReset) {
      //   formReset();
      // }
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleSubmit = async (values: DiscoveryRuleFormInterface, handleReset: () => void) => {
    setFormReset(() => handleReset);
    const { uuid, ...rest } = values;
    if (!isClone) {
      await mutationUpdate.mutateAsync(rest);
    } else {
      await mutationClone.mutateAsync(rest);
    }
  };

  const BREADCRUMB_ITEMS = useDetailBreadcrumbItems({
    data: get(updateElementState, 'data', {}),
    loading: updateElementState.isLoading
  });

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>
            {!isClone ? t('Update USB device group') : t('New USB device group')}
          </CustomTitle>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24}>
          <FormWrapper
            isError={updateElementState.isError}
            isLoading={updateElementState.isLoading}>
            <MainHostForm
              handleSubmit={handleSubmit}
              defaultValues={prepareUsbDeviceGroupForEditDto({
                ...get(updateElementState, 'data', {})
              })}
              actionLoading={!isClone ? mutationUpdate.isLoading : mutationClone.isLoading}
              isClone={isClone}
              updateButtons={
                <>
                  <CustomButton
                    htmlType="button"
                    onClick={() => {
                      navigate('/configuration/usb-device-groups');
                    }}>
                    {t('Cancel')}
                  </CustomButton>
                  <CustomModalConfirm
                    isLoading={mutationDelete.isLoading}
                    isSuccess={mutationDelete.isSuccess}
                    trigger={<CustomButton danger>{t('Delete')}</CustomButton>}
                    onOk={() => handleDelete()}
                    content={t(`Delete ?`) as string}
                  />
                  <CustomModalConfirm
                    quicklyClose={true}
                    trigger={<CustomButton htmlType="button">{t('Clone')}</CustomButton>}
                    onOk={() => setIsClone(true)}
                    content={t(`Clone ?`) as string}
                  />
                  <CustomButton
                    type="primary"
                    htmlType="submit"
                    loading={mutationUpdate.isLoading}
                    disabled={mutationUpdate.isLoading}>
                    {t('Update')}
                  </CustomButton>
                </>
              }
            />
          </FormWrapper>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default UpdateUsbDeviceGroupPage;

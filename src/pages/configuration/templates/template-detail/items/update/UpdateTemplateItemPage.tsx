import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import { ItemMethods, TemplateMethods } from 'api/Methods';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomModalConfirm from 'components/molecules/custom-modal-confirm/CustomModalConfirm';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import { ItemFormInterface } from 'interfaces/api/item.interface';
import { get, isArray, isEmpty } from 'lodash';
import { useFullDetailBreadcrumbItems } from 'pages/configuration/templates/breadcrumbs/useFullDetailBreadcrumbItems';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery } from 'react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { prepareItemForEditDto } from 'services/prepare-data/item.dto';
import styled from 'styled-components';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import MainHostForm from '../forms/MainForm';

const StyledPage = styled.div``;

const UpdateTemplateItemPage = () => {
  const { t } = useTranslation();
  const { templateid, itemid } = useParams();
  const navigate = useNavigate();
  const [isClone, setIsClone] = useState<boolean>(false);
  const [formReset, setFormReset] = useState<(() => void) | null>(null);

  const { id } = useParams();

  const updateElementState = useQuery({
    queryKey: ['item-one', itemid],
    queryFn: () =>
      ApiService.AnyRequest(ItemMethods.itemGet, {
        itemids: itemid,
        selectPreprocessing: 'extend',
        selectTags: ['tag', 'value']
      }),
    select: (response) => {
      if (isArray(response) && !isEmpty(response)) {
        return response[0];
      }
      return null;
    }
  });

  const mutationDelete = useMutation({
    mutationFn: (value: string | number | undefined) =>
      ApiService.AnyRequest(ItemMethods.itemDelete, [value]),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Item deleted !') as string);
      navigate('/configuration/templates');
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleDelete = async () => {
    await mutationDelete.mutateAsync(itemid);
  };

  const mutationClone = useMutation({
    mutationFn: (values: ItemFormInterface) =>
      ApiService.AnyRequest(ItemMethods.itemCreate, values),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Item created !') as string);
      navigate(`/configuration/templates/items?templateids=${JSON.stringify([templateid])}`);
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const mutationUpdate = useMutation({
    mutationFn: (values: ItemFormInterface) =>
      ApiService.AnyRequest(ItemMethods.itemUpdate, { itemid: itemid, ...values }),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Item updated !') as string);
      navigate(`/configuration/templates/items?templateids=${JSON.stringify([templateid])}`);
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleSubmit = async (values: ItemFormInterface, handleReset: () => void) => {
    setFormReset(() => handleReset);
    const { uuid, ...rest } = values;
    if (!isClone) {
      await mutationUpdate.mutateAsync(rest);
    } else {
      await mutationClone.mutateAsync(rest);
    }
  };

  const BREADCRUMB_ITEMS = useFullDetailBreadcrumbItems({ id: templateid });

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>
            {!isClone
              ? t('Update item', { ns: 'configuration' })
              : t('New item', { ns: 'configuration' })}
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
              defaultValues={prepareItemForEditDto({ ...get(updateElementState, 'data', {}) })}
              actionLoading={!isClone ? mutationUpdate.isLoading : mutationClone.isLoading}
              isClone={isClone}
              updateButtons={
                <>
                  <CustomButton
                    htmlType="button"
                    onClick={() => {
                      navigate(
                        `/configuration/templates/items?templateids=${JSON.stringify([templateid])}`
                      );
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

export default UpdateTemplateItemPage;

import { yupResolver } from '@hookform/resolvers/yup';
import { Flex, Form, Tabs } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomTabs from 'components/atoms/custom-tabs/CustomTabs';
import { MapFormInterface } from 'interfaces/api/map.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import React, { useEffect } from 'react';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { prepareMapDto } from 'services/prepare-data/map.dto';
import * as yup from 'yup';
import MapForm from './MapForm';
import SharingForm from './SharingForm';

const MainForm: React.FC<MainFormInterface<MapFormInterface>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false,
  isClone = false,
  updateButtons
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({
    name: yup.string().required('Field is required !')
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    width: 800,
    height: 600,
    expandproblem: '1',
    show_unack: '0',
    backgroundid: '0',
    label_location: '0',
    label_type_hostgroup: '2',
    label_type_host: '2',
    label_type_trigger: '2',
    label_type_map: '2',
    label_type_image: '2',
    severity_min: '0',
    urls: [{ name: '', url: '', elementtype: '0' }],
    private: '1'
  };

  const methods = useForm<MapFormInterface>({
    defaultValues: { ...mainDefaultValues, ...defaultValues },
    resolver
  });

  const { reset, handleSubmit: handleFormSubmit } = methods;

  const handleReset = () => {
    reset({});
  };

  const onSubmit: SubmitHandler<MapFormInterface> = (values) => {
    handleSubmit(prepareMapDto(values), handleReset);
  };

  useEffect(() => {
    if (updateButtons) {
      reset(defaultValues);
    }
  }, [defaultValues]);

  return (
    <Form
      layout="vertical"
      className="create-form"
      name="create-form"
      size="large"
      onFinish={handleFormSubmit(onSubmit)}>
      <FormProvider {...methods}>
        <Flex vertical gap={'32px'}>
          <CustomTabs>
            <Tabs.TabPane tab={t('Map', { ns: 'monitoring' })} key="1">
              <MapForm readOnly={readOnly} />
            </Tabs.TabPane>
            <Tabs.TabPane tab={t('Sharing', { ns: 'monitoring' })} key="2">
              <SharingForm readOnly={readOnly} />
            </Tabs.TabPane>
          </CustomTabs>
          {!readOnly && (
            <Form.Item>
              <Flex align="center" justify="end" gap="16px">
                {!isClone && updateButtons ? (
                  <>{updateButtons}</>
                ) : (
                  <>
                    <CustomButton htmlType="button" onClick={handleReset}>
                      {t('Reset')}
                    </CustomButton>
                    <CustomButton
                      type="primary"
                      htmlType="submit"
                      loading={actionLoading}
                      disabled={actionLoading}>
                      {t('Add')}
                    </CustomButton>
                  </>
                )}
              </Flex>
            </Form.Item>
          )}
        </Flex>
      </FormProvider>
    </Form>
  );
};

export default MainForm;

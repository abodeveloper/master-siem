import { AppstoreAddOutlined } from '@ant-design/icons';
import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Modal, Row } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import { get } from 'lodash';
import { useState } from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

interface FormInputs {
  name: string;
  display_period: string;
}

export const Styled = styled.div``;

const EditPage = ({
  pageIndex,
  dashboard,
  setDashboard
}: {
  pageIndex: any;
  dashboard: any;
  setDashboard: any;
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    reset();
  };

  const { t } = useTranslation();

  const schema = yup.object().shape({
    name: yup.string().required(t('Field is required') as string),
    display_period: yup.string().required(t('Field is required') as string)
  });

  const selectedPage = get(dashboard, `pages[${pageIndex}]`, {});

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<FormInputs>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: get(selectedPage, 'name', ''),
      display_period: get(selectedPage, 'display_period', '30')
    }
  });

  const onSubmit: SubmitHandler<FormInputs> = async (data) => {
    const submitData: any = {
      ...dashboard,
      pages: get(dashboard, 'pages', []).map((page: any, index: number) => {
        if (index === pageIndex) {
          // pageIndex ga mos kelgan page'ni yangilash
          return {
            ...page,
            name: get(data, 'name'), // yangi nom
            display_period: get(data, 'display_period') // yangi display period
          };
        }
        // pageIndex mos kelmasa, avvalgi page'ni qaytarish
        return page;
      })
    };

    const { uuid, ...rest } = submitData;

    setDashboard(submitData);
    handleCancel();
    reset();
  };

  const DISPLAY_PERIODS = [
    {
      label: t('10 seconds', { ns: 'monitoring' }),
      value: '10'
    },
    {
      label: t('30 seconds', { ns: 'monitoring' }),
      value: '30'
    },
    {
      label: t('1 minute', { ns: 'monitoring' }),
      value: '60'
    },
    {
      label: t('2 minutes', { ns: 'monitoring' }),
      value: '120'
    },
    {
      label: t('10 minutes', { ns: 'monitoring' }),
      value: '600'
    },
    {
      label: t('30 minutes', { ns: 'monitoring' }),
      value: '1800'
    },
    {
      label: t('1 hour', { ns: 'monitoring' }),
      value: '3600'
    }
  ];

  return (
    <Styled>
      <CustomButton size="large" type="default" onClick={showModal}>
        {t('Edit page')}
      </CustomButton>
      <Modal
        title={t('Dashboard page properties')}
        open={isModalVisible}
        onCancel={handleCancel}
        footer={[
          <Flex justify="end" key="footer" gap={'middle'}>
            <CustomButton key="cancel" onClick={handleCancel}>
              {t('Cancel')}
            </CustomButton>
            <CustomButton key="submit" type="primary" onClick={handleSubmit(onSubmit)}>
              {t('Edit')}
            </CustomButton>
          </Flex>
        ]}>
        <Form layout="vertical" onFinish={handleSubmit(onSubmit)} style={{ margin: '30px 0px' }}>
          <Row gutter={[20, 20]}>
            <Col span={24}>
              <Form.Item
                label={t('Name', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'name')}
                required={true}>
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => <CustomInput {...field} />}
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                label={t('Default page display period', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'display_period')}
                required={true}>
                <Controller
                  name="display_period"
                  control={control}
                  render={({ field }) => <CustomSelect {...field} options={DISPLAY_PERIODS} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </Styled>
  );
};

export default EditPage;

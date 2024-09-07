import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Col, Flex, Form, Modal, Row, Table, Tag, Tooltip } from 'antd';
import { MediaTypeMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomCheckboxGroup from 'components/form-elements/custom-checkbox-group/CustomCheckboxGroup';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import useOptions from 'hooks/api/useOptions';
import useSeverityInfo from 'hooks/helpers/useSeverityInfo';
import useSeverity from 'hooks/options/useSeverity';
import { t } from 'i18next';
import { OptionInterface } from 'interfaces/common/option.interface';
import React, { useEffect, useState } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getLabelFromValue, getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

const SeverityTag = ({ severity, active }: { severity: string; active: boolean }) => {
  const { severityName, severityColor } = useSeverityInfo({ severity });
  return (
    <Tooltip title={`${severityName} (${active ? t('On') : t('Off')})`}>
      <Tag color={active ? severityColor : ''}>{severityName.slice(0, 1)}</Tag>
    </Tooltip>
  );
};

const Media = ({ setValue, defaultData }: { setValue: any; defaultData: any[] }) => {
  const [data, setData] = useState<any[]>(defaultData);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);

  const handleEdit = (index: number) => {
    setEditingIndex(index);
    setIsModalVisible(true);
  };

  const handleDelete = (index: number) => {
    setData((prevData) => prevData.filter((_, i) => i !== index));
  };

  const handleSubmit = (values: any) => {
    if (editingIndex !== null) {
      handleUpdate(values);
    } else {
      handleAdd(values);
    }
    setEditingIndex(null);
  };

  const handleUpdate = (values: any) => {
    setData((prevData) => prevData.map((item, i) => (i === editingIndex ? values : item)));
    setIsModalVisible(false);
  };

  const handleAdd = (values: any) => {
    setData((prevData) => [...prevData, { ...values }]);
    setIsModalVisible(false);
  };

  const openAddModal = () => {
    setEditingIndex(null);
    setIsModalVisible(true);
  };

  const closeAddModal = () => {
    setEditingIndex(null);
    setIsModalVisible(false);
  };

  const columns = [
    {
      title: t('Type', { ns: 'administration' }),
      dataIndex: 'mediatypeid',
      render: (value: string) => {
        return <>{getLabelFromValue(mediaTypeOptions, value)}</>;
      }
    },
    {
      title: t('Send to', { ns: 'administration' }),
      dataIndex: 'sendto'
    },
    {
      title: t('When active', { ns: 'administration' }),
      dataIndex: 'period'
    },
    {
      title: t('Use if severity', { ns: 'administration' }),
      dataIndex: 'severity',
      render: (severity: string[]) => {
        const S_DATA = ['0', '1', '2', '3', '4', '5'];

        return (
          <Flex>
            {S_DATA.map((item, index) => (
              <SeverityTag severity={item} active={severity.includes(item)} />
            ))}
          </Flex>
        );
      }
    },
    {
      title: t('Status', { ns: 'administration' }),
      dataIndex: 'active',
      render: (active: any) => {
        switch (active) {
          case true:
            return <span style={{ color: 'green' }}>{t('Enabled', { ns: 'administration' })}</span>;
          case false:
            return <span style={{ color: 'red' }}>{t('Disabled', { ns: 'administration' })}</span>;
        }
      }
    },
    {
      title: t('Actions', { ns: 'administration' }),
      width: '100px',
      render: (_, record: any, index: number) => (
        <Flex gap={'middle'}>
          <Button size="small" onClick={() => handleEdit(index)}>
            {t('Edit')}
          </Button>
          <Button size="small" danger onClick={() => handleDelete(index)}>
            {t('Delete')}
          </Button>
        </Flex>
      )
    }
  ];

  const { options: mediaTypeOptions } = useOptions({
    method: MediaTypeMethods.mediaTypeGet,
    params: {},
    options: { label: 'name', value: 'mediatypeid' }
  });

  const SEVERITY_OPTIONS = useSeverity();

  useEffect(() => {
    const updatedData = [...data];
    setValue('medias', updatedData);
  }, [data]);

  return (
    <Flex vertical gap={'large'}>
      <Table
        columns={columns}
        bordered={true}
        dataSource={data}
        rowKey="usrgrpid"
        pagination={false}
        footer={() => (
          <Flex gap={'large'}>
            <CustomButton size={'middle'} type="primary" onClick={openAddModal}>
              {t('Add')}
            </CustomButton>
          </Flex>
        )}
      />
      <Modal
        title={
          editingIndex !== null
            ? t('Edit', { ns: 'administration' })
            : t('Add', { ns: 'administration' })
        }
        width={450}
        open={isModalVisible}
        footer={null}
        onCancel={closeAddModal}>
        <MediaForm
          defaultValues={editingIndex !== null ? data[editingIndex] : null}
          readOnly={false}
          onSubmit={handleSubmit}
          onCancel={closeAddModal}
          mediaTypeOptions={mediaTypeOptions}
          SEVERITY_OPTIONS={SEVERITY_OPTIONS}
        />
      </Modal>
    </Flex>
  );
};

export default Media;

interface FormProps {
  onSubmit: (user: any) => void;
  defaultValues?: any;
  readOnly?: boolean;
  onCancel: () => void;
  mediaTypeOptions: OptionInterface[];
  SEVERITY_OPTIONS: OptionInterface[];
}

const MediaForm: React.FC<FormProps> = ({
  defaultValues = {},
  readOnly = false,
  onSubmit,
  onCancel,
  mediaTypeOptions,
  SEVERITY_OPTIONS
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({
    mediatypeid: yup.string().required('Field is required !'),
    sendto: yup.string().required('Field is required !'),
    period: yup.string().required('Field is required !')
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    period: '1-7,00:00-24:00',
    severity: ['0', '1', '2', '3', '4', '5'],
    active: true
  };

  const methods = useForm<any>({
    defaultValues: { ...mainDefaultValues, ...defaultValues },
    resolver
  });

  const {
    control,
    formState: { errors },
    reset,
    handleSubmit
  } = methods;

  const handleReset = () => {
    reset({});
  };

  const onSubmitHandler: SubmitHandler<any> = (values) => {
    onSubmit(values);
    handleReset();
  };

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues]);

  return (
    <Form
      layout="vertical"
      name="create-form"
      size="large"
      onFinish={handleSubmit(onSubmitHandler)}>
      <FormProvider {...methods}>
        <Row gutter={[20, 20]} style={{ marginTop: '25px' }}>
          <Col span={24}>
            <Form.Item
              label={t('Type', { ns: 'administration' })}
              {...getValidationStatus(errors, 'mediatypeid')}
              required={true}>
              <Controller
                name="mediatypeid"
                control={control}
                render={({ field }) => <CustomSelect {...field} options={mediaTypeOptions} />}
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              label={t('Send to', { ns: 'administration' })}
              {...getValidationStatus(errors, 'sendto')}
              required={true}>
              <Controller
                name="sendto"
                control={control}
                render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              label={t('When active', { ns: 'administration' })}
              {...getValidationStatus(errors, 'period')}
              required={true}>
              <Controller
                name="period"
                control={control}
                render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              label={t('Use if severity', { ns: 'administration' })}
              {...getValidationStatus(errors, 'severity')}
              required={false}>
              <Controller
                name="severity"
                control={control}
                render={({ field }) => (
                  <CustomCheckboxGroup {...field} options={SEVERITY_OPTIONS} span={8} />
                )}
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              label={t('Enabled', { ns: 'administration' })}
              {...getValidationStatus(errors, 'status')}
              required={false}>
              <Controller
                name="status"
                control={control}
                render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item>
              <Flex justify="end" gap={'middle'}>
                <CustomButton
                  htmlType="button"
                  onClick={() => {
                    onCancel();
                    handleReset();
                  }}>
                  {t('Cancel')}
                </CustomButton>
                <CustomButton type="primary" htmlType="submit">
                  {defaultValues ? t('Edit') : t('Add')}
                </CustomButton>
              </Flex>
            </Form.Item>
          </Col>
        </Row>
      </FormProvider>
    </Form>
  );
};

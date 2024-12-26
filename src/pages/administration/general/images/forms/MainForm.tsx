import { UploadOutlined } from '@ant-design/icons';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Col, Flex, Form, Image, Row, Upload } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import { ImageFormInterface } from 'interfaces/api/image.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import React, { useEffect, useState } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { prepareImageDto } from 'services/prepare-data/image.dto';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

const MainForm: React.FC<MainFormInterface<ImageFormInterface>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false,
  isClone = false,
  updateButtons
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [fileList, setFileList] = useState<any[]>([]);
  const handleUploadChange = (info: any) => {
    const newFileList = info.fileList.slice(-1); // Faqat oxirgi yuklangan faylni saqlaymiz
    setFileList(newFileList);
  };

  const validationSchema = yup.object().shape({
    name: yup.string().required('Field is required !')
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    icon: '1'
  };

  const methods = useForm<ImageFormInterface>({
    defaultValues: { ...mainDefaultValues, ...defaultValues },
    resolver
  });

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors },
    reset,
    handleSubmit: handleFormSubmit
  } = methods;

  const handleReset = () => {
    reset({});
  };

  const onSubmit: SubmitHandler<ImageFormInterface> = async (values) => {
    const imageDto = await prepareImageDto({
      name: values.name,
      imagetype: values.imagetype,
      image: fileList[0]?.originFileObj
    });

    handleSubmit(imageDto, handleReset);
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
          <Flex vertical gap={'20px'}>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('Name', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'name')}
                  required={true}>
                  <Controller
                    name="name"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  label={t('Image type', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'imagetype')}
                  required={true}>
                  <Controller
                    name="imagetype"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect
                        options={[
                          { label: t('Icon', { ns: 'administration' }), value: '1' },
                          { label: t('Backgorund image', { ns: 'administration' }), value: '2' }
                        ]}
                        {...field}
                        disabled={readOnly}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('Upload', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'image')}
                  required={true}>
                  <Controller
                    name="image"
                    defaultValue={[]}
                    control={control}
                    render={({ field }) => (
                      <Upload
                        listType="picture"
                        maxCount={1} // Faqat bitta fayl yuklash mumkin
                        accept="image/*"
                        fileList={fileList}
                        onChange={handleUploadChange}
                        beforeUpload={(file) => {
                          field.onChange([file]);
                          return false;
                        }}>
                        <Button icon={<UploadOutlined />}>{t('Select file')}</Button>
                      </Upload>
                    )}
                  />
                </Form.Item>
              </Col>
            </Row>

            {updateButtons && (
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item label={t('Image', { ns: 'administration' })} required={false}>
                    <Image src={`data:image/png;base64,${defaultValues.preview_image}`} />
                  </Form.Item>
                </Col>
              </Row>
            )}
          </Flex>

          {!readOnly && (
            <Form.Item>
              <Flex align="center" justify="end" gap="16px">
                {!isClone && updateButtons ? (
                  <>{updateButtons}</>
                ) : (
                  <>
                    <CustomButton
                      htmlType="button"
                      onClick={() => navigate('/administration/general/images')}>
                      {t('Cancel')}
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

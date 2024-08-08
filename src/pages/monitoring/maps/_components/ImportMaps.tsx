import { UploadOutlined } from '@ant-design/icons';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Col, Flex, Form, Modal, Row, Typography, Upload } from 'antd';
import { RcFile } from 'antd/lib/upload';
import ApiService from 'api/ApiService';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomCheckbox from 'components/form-elements/custom-checkbox/CustomCheckbox';
import { useState } from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import styled from 'styled-components';
import { getValidationStatus, handleSuccessNotification } from 'utils/helper';
import * as yup from 'yup';

const readFileAsText = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      if (event.target) {
        resolve(event.target.result as string);
      }
    };

    reader.onerror = (event) => {
      reject(event.target?.error);
    };

    reader.readAsText(file);
  });
};

const getFileExtension = (filename: string) => {
  return filename.split('.').pop()?.toLowerCase() || '';
};

interface MapImportFormInputs {
  file: RcFile[];
  rules: {
    maps: {
      createMissing: boolean;
      updateExisting: boolean;
    };
    images: {
      createMissing: boolean;
      updateExisting: boolean;
    };
  };
}

export const Styled = styled.div``;

const ImportMaps = ({ refetch }: { refetch: any }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const { t } = useTranslation();

  const schema = yup.object().shape({
    file: yup.mixed().required(t('File is required') as string)
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<MapImportFormInputs>({
    resolver: yupResolver(schema),
    defaultValues: {
      file: [],
      rules: {
        maps: {
          createMissing: true,
          updateExisting: true
        },
        images: {
          createMissing: true,
          updateExisting: false
        }
      }
    }
  });

  const mutation = useMutation({
    mutationFn: (formData: FormData) =>
      ApiService.AnyRequest('configuration.import', { ...formData }),
    onSuccess: () => {
      handleSuccessNotification(t('Imported successfully !') as string);
      handleCancel();
      reset();
      refetch();
    },
    onError: (error) => {
      console.log(error);
    }
  });

  const onSubmit: SubmitHandler<MapImportFormInputs> = async (data) => {
    if (!data.file || data.file.length === 0) {
      return;
    }

    const selectedFile = data.file[0];

    let savedFileContent = '';

    try {
      savedFileContent = await readFileAsText(selectedFile);
    } catch (error) {
      console.error("Faylni o'qishda xatolik yuz berdi:", error);
      return;
    }

    const submitData: any = {
      format: getFileExtension(selectedFile.name),
      rules: data.rules,
      source: savedFileContent
    };

    mutation.mutateAsync(submitData);
  };

  return (
    <Styled>
      <CustomButton size="large" icon={<UploadOutlined />} onClick={showModal}>
        {t('Import')}
      </CustomButton>
      <Modal
        title={t('Import')}
        centered={true}
        open={isModalVisible}
        onCancel={handleCancel}
        footer={[
          <Flex justify="end" key="footer" gap={'middle'}>
            <CustomButton key="cancel" onClick={handleCancel}>
              {t('Cancel')}
            </CustomButton>
            <CustomButton
              loading={mutation.isLoading}
              disabled={mutation.isLoading}
              key="submit"
              type="primary"
              onClick={handleSubmit(onSubmit)}>
              {t('Import')}
            </CustomButton>
          </Flex>
        ]}>
        <Form layout="vertical" onFinish={handleSubmit(onSubmit)} style={{ margin: '30px 0px' }}>
          <Row gutter={[20, 20]}>
            <Col span={24}>
              <Form.Item
                label={t('Import file')}
                {...getValidationStatus(errors, 'file')}
                required={true}>
                <Controller
                  name="file"
                  defaultValue={[]}
                  control={control}
                  render={({ field }) => (
                    <Upload
                      beforeUpload={(file) => {
                        field.onChange([file]);
                        return false;
                      }}
                      maxCount={1}>
                      <Button icon={<UploadOutlined />}>{t('Select file')}</Button>
                    </Upload>
                  )}
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label={t('Rules')}>
                <Flex vertical gap={'middle'}>
                  <Row gutter={[20, 20]}>
                    <Col span={6}>
                      <Typography.Text></Typography.Text>
                    </Col>
                    <Col span={6}>
                      <Typography.Text>{t('Update existing')}</Typography.Text>
                    </Col>
                    <Col span={6}>
                      <Typography.Text>{t('Create new')}</Typography.Text>
                    </Col>
                  </Row>
                  <Row gutter={[20, 20]}>
                    <Col span={6}>
                      <Typography.Text>{t('Maps')}</Typography.Text>
                    </Col>
                    <Col span={6}>
                      <Form.Item>
                        <Controller
                          name={'rules.maps.updateExisting'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox {...field} checked={field.value} />
                          )}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={6}>
                      <Form.Item>
                        <Controller
                          name={'rules.maps.createMissing'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox {...field} checked={field.value} />
                          )}
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                  <Row gutter={[20, 20]}>
                    <Col span={6}>
                      <Typography.Text>{t('Images')}</Typography.Text>
                    </Col>
                    <Col span={6}>
                      <Form.Item>
                        <Controller
                          name={'rules.images.updateExisting'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox {...field} checked={field.value} />
                          )}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={6}>
                      <Form.Item>
                        <Controller
                          name={'rules.images.createMissing'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox {...field} checked={field.value} />
                          )}
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                </Flex>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </Styled>
  );
};

export default ImportMaps;

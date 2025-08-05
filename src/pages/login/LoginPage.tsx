import { UserOutlined } from '@ant-design/icons';
import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Form, Row, Typography } from 'antd';
import ApiService from 'api/ApiService';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomPasswordInput from 'components/form-elements/custom-password-input/CustomPasswordInput';
import { get } from 'lodash';
import React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import { useNavigate } from 'react-router-dom';
import toast from 'services/notification/toast';
import useAuthStore from 'store/useAuthStore';
import useSettingsStore from 'store/useSettingsStore';
import useUserStore from 'store/useUserStore';
import { getValidationStatus } from 'utils/helper';
import { object, string } from 'yup';
import Logo from '../../assets/images/Logo.svg';
import * as S from './LoginPage.styles';
import useUserSettingsStore from 'store/useUserSettingsStore';

const { Title, Text } = Typography;

interface FormData {
  user: string;
  password: string;
}

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { setAccessToken } = useAuthStore();
  const { setMe } = useUserStore();
  const { setSettings } = useSettingsStore();
  const { setUserSettings } = useUserSettingsStore();

  const schema = object().shape({
    user: string().required(String(t('Username is required !!!', { ns: 'auth' }))),
    password: string().required(String(t('Password is required !!!', { ns: 'auth' })))
  });

  const { mutate, isLoading } = useMutation({
    mutationFn: ApiService.Login,
    mutationKey: ['login'],
    onSuccess: async (data: string) => {
      try {
        const responseMe = await ApiService.GetMe(data);
        setAccessToken(data);
        setMe(responseMe);
        navigate('/');
        const responseSettings = await ApiService.GetSettings();
        const responseUserSettings = await ApiService.GetUserSettings();
        setSettings(responseSettings);
        setUserSettings(responseUserSettings);
      } catch (error) {
        toast
          .setMessage(get(error, 'message', ''))
          .setDesc(get(error, 'data', ''))
          .error();
      }
    }
  });

  const {
    handleSubmit,
    register,
    control,
    formState: { errors }
  } = useForm<FormData>({
    defaultValues: { user: '', password: '' },
    resolver: yupResolver(schema)
  });

  const onSubmit = (values: FormData) => {
    mutate(values);
  };

  return (
    <S.LoginPage>
      <S.Card>
        <Row gutter={[0, 24]}>
          <Col span={24}>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <img src={Logo} alt="" />
            </div>
          </Col>
          <Col span={24}>
            <S.TitleBox>
              <Title>{t('Sign in', { ns: 'auth' })}</Title>
              <Text>{t('Please enter your account details to login.', { ns: 'auth' })}</Text>
            </S.TitleBox>
          </Col>
          <Col span={24}>
            <Form
              layout="vertical"
              className="login-form"
              name="login-form"
              size="large"
              onFinish={handleSubmit(onSubmit)}>
              <Row gutter={[0, 16]}>
                <Col span={24}>
                  <Form.Item
                    label={t('Username', { ns: 'auth' })}
                    {...getValidationStatus(errors, 'user')}
                    required={true}>
                    <Controller
                      name="user"
                      control={control}
                      render={({ field }) => (
                        <CustomInput
                          {...field}
                          placeholder={t('Enter your username', { ns: 'auth' })}
                          prefix={<UserOutlined />}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item
                    label={t('Password', { ns: 'auth' })}
                    {...getValidationStatus(errors, 'password')}
                    required={true}>
                    <Controller
                      name="password"
                      control={control}
                      render={({ field }) => (
                        <CustomPasswordInput
                          {...field}
                          placeholder={t('Enter your password', { ns: 'auth' })}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <CustomButton
                    type="primary"
                    style={{ width: '100%' }}
                    htmlType="submit"
                    loading={isLoading}
                    disabled={isLoading}>
                    {t('SIGN IN', { ns: 'auth' })}
                  </CustomButton>
                </Col>
              </Row>
            </Form>
          </Col>
        </Row>
      </S.Card>
      <S.FooterText>
        {t('Copright 2025 Master SIEM - Developed by ООО «MASTER»', { ns: 'auth' })}
      </S.FooterText>
    </S.LoginPage>
  );
};

export default LoginPage;

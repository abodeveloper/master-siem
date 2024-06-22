import { LockFilled, UserOutlined } from '@ant-design/icons';
import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Form, Row, Typography } from 'antd';
import ApiService from 'api/ApiService';
import CustomButton from 'components/Atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import { get } from 'lodash';
import React from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import { useNavigate } from 'react-router-dom';
import toast from 'services/toast.service';
import useAuthStore from 'store/useAuthStore';
import useUserStore from 'store/useUserStore';
import { object, string } from 'yup';
import Logo from '../../assets/images/Logo.svg';
import * as S from './LoginPage.styles';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';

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

  const schema = object().shape({
    user: string().required('Username is required !!!'),
    password: string().required('Password is required !!!')
  });

  const { mutate, isLoading } = useMutation({
    mutationFn: ApiService.Login,
    mutationKey: ['login'],
    onSuccess: (data: string) => {
      ApiService.GetMe(data)
        .then(async (response) => {
          setAccessToken(data);
          setMe(response);
          navigate('/');
        })
        .catch((error) => {
          toast.setMessage(get(error, 'message')).setDesc(get(error, 'data')).error();
        });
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
                  <CustomInput
                    label="Username"
                    name="user"
                    control={control}
                    errors={errors}
                    placeholder="Enter your user name"
                    type="text"
                    prefix={<UserOutlined />}
                    required={true}
                  />
                </Col>
                <Col span={24}>
                  <CustomInput
                    label="Password"
                    name="password"
                    control={control}
                    errors={errors}
                    placeholder="Enter your password"
                    type="password"
                    prefix={<LockFilled />}
                    required={true}
                  />
                </Col>
                <Col span={24}>
                  <CustomButton
                    type="primary"
                    style={{ width: '100%' }}
                    htmlType="submit"
                    loading={isLoading}>
                    SIGN IN
                  </CustomButton>
                </Col>
              </Row>
            </Form>
          </Col>
        </Row>
      </S.Card>
      <S.FooterText>Copright 2024 Updive SIEM - Developed by ООО «UPDIVE»</S.FooterText>
    </S.LoginPage>
  );
};

export default LoginPage;

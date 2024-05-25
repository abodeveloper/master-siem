import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Card, Col, Form, Row, Typography, theme } from 'antd';
import ApiService from 'api/ApiService';
import CustomInput from 'components/form-elements/CustomInput';
import useAuth from 'hooks/helpers/useAuth';
import { get } from 'lodash';
import React from 'react';
import { useForm } from 'react-hook-form';
import { useMutation } from 'react-query';
import { Navigate, useNavigate } from 'react-router-dom';
import toast from 'services/toast.service';
import useAuthStore from 'store/useAuthStore';
import useUserStore from 'store/useUserStore';
import { object, string } from 'yup';
import Logo from 'assets/images/logo-for-login.png';
import { LockOutlined, UserOutlined } from '@ant-design/icons';

const { Title } = Typography;

interface FormData {
  user: string;
  password: string;
}

const LoginPage: React.FC = () => {
  const navigate = useNavigate();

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
      navigate('/monitoring/dashboard');
      ApiService.GetMe(data)
        .then((response) => {
          setAccessToken(data);
          setMe(response);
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

  const isAuth = useAuth();

  const {
    token: { colorPrimary }
  } = theme.useToken();

  if (isAuth) {
    return <Navigate to="/monitoring/dashboard" />;
  }

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: colorPrimary
      }}>
      <Card style={{ width: 500, padding: '20px' }}>
        <Form
          layout="vertical"
          className="login-form"
          name="login-form"
          size="large"
          onFinish={handleSubmit(onSubmit)}>
          <Row gutter={[0, 0]}>
            <Col span={24}>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <img src={Logo} width={'200px'} alt="" />
              </div>
            </Col>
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
                prefix={<LockOutlined />}
                required={true}
              />
            </Col>

            <Col span={24}>
              <Button
                type="primary"
                style={{ width: '100%' }}
                htmlType="submit"
                loading={isLoading}>
                Kirish
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
};

export default LoginPage;

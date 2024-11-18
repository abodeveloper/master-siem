import { ArrowLeftOutlined } from '@ant-design/icons';
import { ButtonProps } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

// Define props interface
interface MyButtonProps extends ButtonProps {
  label?: React.ReactNode;
  path?: string;
}

const BackButton: React.FC<MyButtonProps> = ({ label, path, ...rest }) => {
  const { t } = useTranslation();

  const title = label || t('Back', { ns: 'common' });

  const navigate = useNavigate();

  const goBack = () => {
    if (path) {
      navigate(path);
    } else {
      navigate(-1);
    }
  };

  return (
    <CustomButton
      icon={<ArrowLeftOutlined />}
      onClick={goBack}
      type="default"
      size="large"
      {...rest}>
      {title}
    </CustomButton>
  );
};

export default BackButton;

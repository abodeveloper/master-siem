import { ArrowLeftOutlined } from '@ant-design/icons';
import { ButtonProps } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

// Define props interface
interface MyButtonProps extends ButtonProps {
  label?: React.ReactNode;
}

const BackButton: React.FC<MyButtonProps> = ({ label, ...rest }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const title = label || t('Back', { ns: 'common' });

  return (
    <CustomButton
      icon={<ArrowLeftOutlined />}
      onClick={() => navigate(-1)}
      type="default"
      size="large"
      {...rest}>
      {title}
    </CustomButton>
  );
};

export default BackButton;

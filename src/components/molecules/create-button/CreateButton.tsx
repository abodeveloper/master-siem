import { FilterFilled, PlusOutlined } from '@ant-design/icons';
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

const CreateButton: React.FC<MyButtonProps> = ({ label, path = 'create', ...rest }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const title = label || t('Create', { ns: 'common' });

  return (
    <CustomButton
      icon={<PlusOutlined />}
      type="primary"
      size="large"
      onClick={() => navigate(path)}
      {...rest}>
      {title}
    </CustomButton>
  );
};

export default CreateButton;

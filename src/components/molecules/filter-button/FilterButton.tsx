import { FilterFilled } from '@ant-design/icons';
import { ButtonProps } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import React from 'react';
import { useTranslation } from 'react-i18next';

// Define props interface
interface MyButtonProps extends ButtonProps {
  label?: React.ReactNode;
}

const FilterButton: React.FC<MyButtonProps> = ({ label, ...rest }) => {
  const { t } = useTranslation();

  const title = label || t('Filter', { ns: 'common' });

  return (
    <CustomButton icon={<FilterFilled />} type="default" size="large" {...rest}>
      {title}
    </CustomButton>
  );
};

export default FilterButton;

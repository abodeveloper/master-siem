import { Input, Switch, SwitchProps } from 'antd';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';

export interface CustomSwitchProps extends SwitchProps {}

const StyledElelement = styled(Switch)`
  // Stil qoshishingiz mumkin, hozircha bo'sh qoldirilgan
`;

const CustomSwitch: React.FC<CustomSwitchProps> = ({ ...rest }) => {
  const { t } = useTranslation();
  return <StyledElelement {...rest} />;
};

export default CustomSwitch;

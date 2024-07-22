import { Input } from 'antd';
import { TextAreaProps } from 'antd/lib/input';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';

const { TextArea } = Input;

export interface CustomTeaxtareaProps extends TextAreaProps {}

const StyledElelement = styled(TextArea)`
  // Stil qoshishingiz mumkin, hozircha bo'sh qoldirilgan
`;

const CustomTextarea: React.FC<CustomTeaxtareaProps> = ({
  autoSize = { minRows: 4, maxRows: 6 },
  ...rest
}) => {
  const { t } = useTranslation();
  return (
    <StyledElelement placeholder={t('Description ....')} autoSize={autoSize} allowClear {...rest} />
  );
};

export default CustomTextarea;

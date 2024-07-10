import { Input } from 'antd';
import { TextAreaProps } from 'antd/lib/input';
import styled from 'styled-components';

const { TextArea } = Input;

export interface CustomTeaxtareaProps extends TextAreaProps {}

const StyledElelement = styled(TextArea)`
  // Stil qoshishingiz mumkin, hozircha bo'sh qoldirilgan
`;

const CustomTextarea: React.FC<CustomTeaxtareaProps> = ({
  autoSize = { minRows: 2, maxRows: 6 },
  ...rest
}) => {
  return <StyledElelement autoSize={autoSize} allowClear {...rest} />;
};

export default CustomTextarea;

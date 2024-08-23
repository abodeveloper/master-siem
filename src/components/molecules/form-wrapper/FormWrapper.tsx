import { Card, Result, Spin } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const Styled = styled(Card)`
  border-radius: ${(props) => props.theme.radius.radiusmd};
  border: 1px solid ${(props) => props.theme.colors.borderActionNormal};
  &.outer-card .ant-card-body {
    padding: 32px;
  }
  .ant-card {
    border-radius: ${(props) => props.theme.radius.radiusmd};
    border: 1px solid ${(props) => props.theme.colors.borderActionNormal};
    .ant-card-body {
      padding: 16px; /* Masalan, ichki Card uchun boshqa padding */
    }
  }
`;

// Define props interface
interface Props {
  isError?: boolean;
  isLoading?: boolean;
  children?: React.ReactNode;
}

// Create your component
const FormWrapper: React.FC<Props> = ({
  isError = false,
  isLoading = false,
  children,
  ...rest
}) => {
  return (
    <Styled className="outer-card" {...rest}>
      {isError ? (
        <>
          <Error />
        </>
      ) : (
        <>
          {isLoading ? (
            <>
              <Loading />
            </>
          ) : (
            <>{children}</>
          )}
        </>
      )}
    </Styled>
  );
};

export default FormWrapper;

export const S = styled.div`
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const contentStyle: React.CSSProperties = {
  padding: 50,
  background: 'rgba(0, 0, 0, 0.05)',
  borderRadius: 4
};

const content = <div style={contentStyle} />;

const Loading = () => {
  const { t } = useTranslation();

  return (
    <S>
      <Spin tip={t('Loading')} size="large">
        {content}
      </Spin>
    </S>
  );
};

const Error: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  return (
    <Result
      status="500"
      title="500"
      subTitle={t('Sorry, something went wrong.')}
      extra={
        <CustomButton type="primary" onClick={() => navigate(-1)}>
          {t('Back')}
        </CustomButton>
      }
    />
  );
};

import { Card, Result, Spin } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const Styled = styled.div`
`;

// Define props interface
interface Props {
  isError?: boolean;
  isLoading?: boolean;
  children?: React.ReactNode;
}

// Create your component
const DetailWrapper: React.FC<Props> = ({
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

export default DetailWrapper;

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

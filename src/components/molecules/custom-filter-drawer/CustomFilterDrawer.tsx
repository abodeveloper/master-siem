import React from 'react';
import styled from 'styled-components';
import { Col, Divider, Drawer, Flex, Form, Row } from 'antd';
import { useTranslation } from 'react-i18next';
import CustomButton from 'components/Atoms/custom-button/CustomButton';
import CustomDivider from 'components/Atoms/custom-divider/CustomDivider';

const StyledCustomFilterDrawer = styled(Drawer)`
  position: relative;
  border-top-left-radius: ${(props) => props.theme.radius.radiusmd};
  box-shadow: 0px 1px 2px 0px rgba(20, 21, 26, 0.05);
  .ant-drawer-header {
    border-bottom: 1px solid ${(props) => props.theme.colors.borderActionNormal};
    padding: 16px;
    .ant-drawer-header-title {
      display: flex;
      flex-direction: row-reverse;
      .ant-drawer-title {
        color: ${(props) => props.theme.colors.textBasePrimary};
        font-size: 20px;
        font-style: normal;
        font-weight: 600;
        line-height: 28px;
        letter-spacing: -0.24px;
      }
    }
  }
  .ant-drawer-body {
    .filter-form {
      .buttons {
        button {
          width: 100%;
        }
      }
    }
  }
`;

// Define props interface
interface Props {
  children?: React.ReactNode;
  open: boolean;
  loading?: boolean;
  disabled?: boolean;
  onClose: () => void;
  onFinish: () => void;
  onReset: () => void;
}

// Create your component
const CustomFilterDrawer: React.FC<Props> = ({
  open,
  loading = false,
  disabled = false,
  onClose,
  onFinish,
  onReset,
  children,
  ...rest
}) => {
  const { t } = useTranslation();

  return (
    <StyledCustomFilterDrawer
      title={t('Filter', { ns: 'common' })}
      placement="right"
      onClose={onClose}
      open={open}
      {...rest}>
      <Form
        layout="vertical"
        className="filter-form"
        name="filter-form"
        size="small"
        onFinish={onFinish}>
        <>{children}</>
        <CustomDivider style={{ marginTop: '40px ' }} />
        <Row gutter={[16, 16]} className="buttons">
          <Col span={12}>
            <CustomButton onClick={() => onReset()} size="large" htmlType="button">
              {t('Reset all', { ns: 'common' })}
            </CustomButton>
          </Col>
          <Col span={12}>
            <CustomButton
              size="large"
              type="primary"
              htmlType="submit"
              disabled={disabled}
              loading={loading}>
              {t('Apply', { ns: 'common' })}
            </CustomButton>
          </Col>
        </Row>
      </Form>
    </StyledCustomFilterDrawer>
  );
};

export default CustomFilterDrawer;

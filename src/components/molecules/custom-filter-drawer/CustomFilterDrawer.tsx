import { Col, Drawer, Form, Row } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomDivider from 'components/atoms/custom-divider/CustomDivider';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import styled from 'styled-components';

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
  DEFAULT_FILTER_FORM_VALUES?: Record<string, any>;
  width?: number | string;
}

// Create your component
const CustomFilterDrawer: React.FC<Props> = ({
  open,
  loading = false,
  disabled = false,
  onClose,
  DEFAULT_FILTER_FORM_VALUES = {},
  children,
  ...rest
}) => {
  const { t } = useTranslation();
  const { handleSubmit, reset } = useFormContext();
  const [searchParams, setSearchParams] = useSearchParams();

  const onSubmit = async (values: any) => {
    for (const [key, value] of Object.entries(values)) {
      if (
        value !== undefined &&
        value !== null &&
        value !== '' &&
        !(Array.isArray(value) && value.length === 0) // Bo'sh massivni qo'shmaslik
      ) {
        if (Array.isArray(value)) {
          searchParams.set(key, JSON.stringify(value));
        } else {
          searchParams.set(key, String(value));
        }
      } else {
        searchParams.delete(key);
      }
    }
    searchParams.set('page', '1');
    setSearchParams(searchParams, { replace: true });
  };

  const onReset = async () => {
    const filterKeys = Object.keys(DEFAULT_FILTER_FORM_VALUES); // Default filter form keys
    const preservedParams = new URLSearchParams(window.location.search); // Hozirgi URL search parametrlari

    // DEFAULT_FILTER_FORM_VALUES ni tekshirib, faqat bor qiymatlarni saqlaymiz
    for (const key of filterKeys) {
      const value = DEFAULT_FILTER_FORM_VALUES[key];

      if (
        value !== undefined ||
        value !== null ||
        value !== '' ||
        !(Array.isArray(value) && value.length === 0) // Bo'sh massivni qo'shmaslik
      ) {
        if (Array.isArray(value)) {
          preservedParams.set(key, JSON.stringify(value)); // Agar massiv bo'lsa, string formatida saqlash
        } else {
          preservedParams.set(key, String(value)); // Aks holda, string formatida saqlash
        }
      } else {
        // Qiymat bo'sh yoki undefined bo'lsa, saqlanmasin
        preservedParams.delete(key); // Bu yerda faqat DEFAULT_FILTER_FORM_VALUES dagi qiymatlarni o'chirish
      }
    }

    preservedParams.set('page', '1');

    // searchParams yangilash
    setSearchParams(preservedParams, { replace: true });
    //reset(DEFAULT_FILTER_FORM_VALUES)
  };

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
        onFinish={handleSubmit(onSubmit)}>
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

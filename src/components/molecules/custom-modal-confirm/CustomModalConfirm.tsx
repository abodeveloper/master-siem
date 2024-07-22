import { Modal, Button, Flex } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import React, { ReactElement, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { WarningOutlined } from '@ant-design/icons';

const StyledElement = styled(Modal)`
  .ant-modal-header {
    .ant-modal-title {
      .anticon {
        color: #faad14;
        font-size: 25px;
      }
    }
  }
  .ant-modal-body {
    padding: 20px 0;
  }
`;

interface CustomModalConfirmProps {
  trigger: ReactElement;
  title?: string;
  content?: string;
  isSuccess?: boolean | string;
  isLoading?: boolean;
  quicklyClose?: boolean;
  onOk?: () => void;
  onCancel?: () => void;
}

const CustomModalConfirm: React.FC<CustomModalConfirmProps> = ({
  trigger,
  title,
  content,
  isSuccess = true,
  isLoading = false,
  quicklyClose = false,
  onOk,
  onCancel
}) => {
  const { t } = useTranslation();
  const [isModalVisible, setIsModalVisible] = useState(false);

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleOk = () => {
    if (onOk) {
      onOk();
      if (quicklyClose) {
        setIsModalVisible(false);
      }
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
    setIsModalVisible(false);
  };

  const TriggerElement = React.cloneElement(trigger, {
    onClick: showModal
  });

  useEffect(() => {
    if (isSuccess) {
      setIsModalVisible(false);
    }
  }, [isSuccess]);

  return (
    <>
      {TriggerElement}
      <StyledElement
        title={
          <Flex align="center" gap="middle">
            <WarningOutlined />
            {title || t('Confirmation', { ns: 'common' })}
          </Flex>
        }
        open={isModalVisible}
        onCancel={handleCancel}
        width={450}
        footer={[
          <CustomButton key="cancel" onClick={handleCancel}>
            {t('Cancel', { ns: 'common' })}
          </CustomButton>,
          <CustomButton
            key="ok"
            type="primary"
            onClick={handleOk}
            disabled={isLoading}
            loading={isLoading}>
            {t('OK')}
          </CustomButton>
        ]}>
        {content || t('Do you really want to do this?', { ns: 'common' })}
      </StyledElement>
    </>
  );
};

export default CustomModalConfirm;

import { FileDoneOutlined } from '@ant-design/icons';
import { Flex, Modal } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import React, { ReactElement, ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';

const StyledElement = styled(Modal)`
  .ant-modal-header {
    .ant-modal-title {
      .anticon {
        color: ${(props) => props.theme.colors.colorPrimary};
        font-size: 20px;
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
  content?: string | ReactNode;
  isLoading?: boolean;
  quicklyClose?: boolean;
  width?: number;
  onOk?: () => void;
  onCancel?: () => void;
}

const CustomInfoModal: React.FC<CustomModalConfirmProps> = ({
  trigger,
  title,
  content,
  isLoading = false,
  width = 600,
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
      setIsModalVisible(false);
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

  return (
    <>
      {TriggerElement}
      <StyledElement
        title={
          <Flex align="center" gap="middle">
            <FileDoneOutlined />
            {title || t('CVE info', { ns: 'common' })}
          </Flex>
        }
        open={isModalVisible}
        onCancel={handleCancel}
        width={width}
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
        {content}
      </StyledElement>
    </>
  );
};

export default CustomInfoModal;

import React, { useState } from 'react';
import { Modal, Button } from 'antd';
import Draggable from 'react-draggable';
import styled from 'styled-components';

const StyledModal = styled.div`
  .ant-modal-content {
    /* Modal kontentining z-index qiymatini oshiramiz */
    z-index: 1050;
  }
  .ant-modal-header {
    cursor: move; /* Foydalanuvchi sarlavhadan ushlab surishi uchun */
  }
`;

const DraggableModal: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bounds, setBounds] = useState({
    left: 0,
    top: 0,
    bottom: 0,
    right: 0
  });
  const [disabled, setDisabled] = useState(false);
  const draggleRef = React.useRef<HTMLDivElement>(null);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const onStart = (event: React.MouseEvent<HTMLElement, MouseEvent>, uiData: any) => {
    const { clientWidth, clientHeight } = window?.document?.documentElement;
    const targetRect = draggleRef.current?.getBoundingClientRect();
    if (!targetRect) return;

    setBounds({
      left: -targetRect.left + uiData.x,
      right: clientWidth - (targetRect.right - uiData.x),
      top: -targetRect.top + uiData.y,
      bottom: clientHeight - (targetRect.bottom - uiData.y)
    });
  };

  return (
    <StyledModal>
      <Button type="primary" onClick={showModal}>
        Modalni ochish
      </Button>
      <NoMaskModal>
        <Modal
          title={
            <div
              style={{ width: '100%', cursor: 'move' }}
              onMouseOver={() => setDisabled(false)}
              onMouseOut={() => setDisabled(true)}>
              Modalni sarlavhasi
            </div>
          }
          mask={false}
          getContainer={false}
          maskClosable={false}
          open={isModalOpen}
          onCancel={handleCancel}
          footer={null} // O'zingiz sozlashingiz mumkin
          modalRender={(modal) => (
            <Draggable
              bounds={bounds}
              onStart={(event, uiData) => onStart(event, uiData)}
              disabled={disabled}>
              <div ref={draggleRef}>{modal}</div>
            </Draggable>
          )}>
          <p>Bu modalni xohlagan joyingizga surishingiz mumkin.</p>
        </Modal>
      </NoMaskModal>
    </StyledModal>
  );
};

export default DraggableModal;


const NoMaskModal = styled.div`
  .ant-modal-wrap {
    pointer-events: none; /* Modalning fon qismi bilan o‘zaro ta’sirni cheklaydi */
  }
  .ant-modal {
    pointer-events: all; /* Faqat modalning o‘zi ishlaydi */
  }
`;

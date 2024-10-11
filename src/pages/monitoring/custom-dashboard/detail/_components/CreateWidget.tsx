import { Modal } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import { get } from 'lodash';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import WidgetForm from './WidgetForm';

export const Styled = styled.div``;

const CreateWidget = ({
  pageIndex,
  dashboard,
  setDashboard
}: {
  pageIndex: any;
  dashboard: any;
  setDashboard: any;
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const { t } = useTranslation();

  const handleSubmit = async (data: any) => {
    const widgets = get(dashboard, 'pages', [])[pageIndex]?.widgets || [];

    // Oxirgi joylashgan widgetni topamiz
    let lastWidget = null;

    widgets.forEach((widget: any) => {
      if (
        !lastWidget ||
        widget.y > lastWidget.y ||
        (widget.y === lastWidget.y && widget.x > lastWidget.x)
      ) {
        lastWidget = widget;
      }
    });

    // Yangi widget uchun boshlang'ich x va y
    let newX = 0;
    let newY = 0;
    let newWidth = 0;
    let newHeight = 0;

    const widgetWidth = 12;
    const widgetHeight = 4;

    if (lastWidget) {
      if (Number(lastWidget.x) + Number(lastWidget.width) + Number(widgetWidth) <= 24) {
        newX = lastWidget.x + Number(lastWidget.width);
        newY = lastWidget.y;
        newWidth = widgetWidth;
        newHeight = lastWidget.height;
      } else {
        newX = 0;
        newY = Number(lastWidget.y) + Number(lastWidget.height) + Number(widgetHeight);
        newWidth = widgetWidth;
        newHeight = widgetHeight;
      }
    }

    // // Y qiymatini cheklash (y >= 64 bo'lmasligi kerak)
    // if (newY >= 64) {
    //   console.error('No more space to add widgets. Maximum Y value reached.');
    //   return; // Joy tugadi, yangi widget qo'shilmaydi
    // }

    // Yangi widget yaratish
    const my_data = { ...data, x: newX, y: newY, height: newHeight, width: newWidth };

    const submitData: any = {
      ...dashboard,
      pages: get(dashboard, 'pages', []).map((page: any, index: number) => {
        if (index === pageIndex) {
          // Yangi widgetni qo'shamiz
          return {
            ...page,
            widgets: [...get(page, 'widgets', []), my_data]
          };
        }
        return page;
      })
    };

    const { uuid, ...rest } = submitData;

    setDashboard(rest);
    handleCancel();
  };

  return (
    <Styled>
      <CustomButton type="primary" size="large" onClick={showModal}>
        {t('Create widget')}
      </CustomButton>
      <Modal
        title={t('Add widget')}
        open={isModalVisible}
        onCancel={handleCancel}
        width={800}
        footer={null}>
        <WidgetForm handleSubmit={handleSubmit} defaultValues={{}} handleCancel={handleCancel} />
      </Modal>
    </Styled>
  );
};

export default CreateWidget;

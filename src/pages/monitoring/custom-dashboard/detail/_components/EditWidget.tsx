import { Modal } from 'antd';
import { get } from 'lodash';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { prepareWidgetForEditDto } from 'services/prepare-data/widget.dto';
import styled from 'styled-components';
import WidgetForm from './WidgetForm';
import { RiEditLine } from '@remixicon/react';

export const Styled = styled.div``;

const EditWidget = ({
  pageIndex,
  widgetIndex,
  dashboard,
  setDashboard
}: {
  pageIndex: any;
  widgetIndex: any;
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
    const submitData: any = {
      ...dashboard,
      pages: get(dashboard, 'pages', []).map((page: any, index: number) => {
        if (index === pageIndex) {
          // Kerakli widgetni o'zgartiramiz
          return {
            ...page,
            widgets: get(page, 'widgets', []).map((widget: any, idx: number) => {
              if (idx === widgetIndex) {
                // Bu yerda data bilan widgetni yangilaymiz
                return {
                  ...widget,
                  ...data // data orqali kelgan qiymatlarni qo'shamiz
                };
              }
              return widget; // Agar widgetIndex mos bo'lmasa, eski holatda qoldiramiz
            })
          };
        }
        return page; // pageIndex mos bo'lmasa, eski page qaytadi
      })
    };

    const { uuid, ...rest } = submitData;

    setDashboard(rest);
    handleCancel();
  };

  return (
    <Styled>
      <div onClick={showModal}>{t('Update')}</div>
      <Modal
        title={t('Edit widget')}
        open={isModalVisible}
        onCancel={handleCancel}
        width={800}
        footer={null}>
        <WidgetForm
          handleSubmit={handleSubmit}
          defaultValues={prepareWidgetForEditDto(
            get(dashboard, `pages[${pageIndex}].widgets[${widgetIndex}]`)
          )}
          handleCancel={handleCancel}
        />
      </Modal>
    </Styled>
  );
};

export default EditWidget;

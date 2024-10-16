import React, { forwardRef } from 'react';
import { RiDeleteBin6Line, RiEditLine, RiSettings4Line } from '@remixicon/react';
import type { MenuProps } from 'antd';
import { Card, Dropdown, Flex, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import EditWidget from './EditWidget';
import { get } from 'lodash';

const { Title } = Typography;

const Styled = styled(Card)`
  height: 100%;
  border-radius: 0;

  .ant-card-body {
    padding: 0;
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .top {
    border-bottom: 1px solid ${(props) => props.theme.colors.borderActionNormal};
    padding: 0 15px;

    .title {
      font-size: 14px;
      color: ${(props) => props.theme.colors.textBasePrimary};
      margin: 0;
      padding: 15px 0;
    }

    .icon {
      width: 24px;
      height: 24px;
      color: ${(props) => props.theme.colors.colorPrimary};
    }
  }

  .content {
    flex-grow: 1;
    overflow-y: auto;
    height: 100%;
    padding: 10px;

    &::-webkit-scrollbar {
      width: 4px;
      background-color: #f1f1f1;
    }

    &::-webkit-scrollbar-track {
      background-color: #ebf5ff;
    }

    &::-webkit-scrollbar-thumb {
      background: #c1c1c1;
      border-radius: 5px;
    }
  }
`;

interface PropsInterface {
  loading?: boolean;
  pageIndex: number;
  widgetIndex: number;
  dashboard: any;
  setDashboard: any;
  title?: React.ReactNode;
  isEdit: boolean;
  setIsEdit: any;
  children?: React.ReactNode;
}

const CardWrapper = forwardRef<HTMLDivElement, PropsInterface>(
  (
    {
      title,
      pageIndex,
      widgetIndex,
      dashboard,
      setDashboard,
      loading = false,
      isEdit,
      setIsEdit,
      children,
      ...rest
    },
    ref
  ) => {
    const { t } = useTranslation();

    const deleteWidget = () => {
      const pages = get(dashboard, 'pages', []);
      const targetPage = pages[pageIndex];
      const updatedWidgets = targetPage.widgets.filter(
        (widget: any, index: number) => index !== widgetIndex
      );
      const updatedPages = pages.map((page: any, index: number) =>
        index === pageIndex ? { ...page, widgets: updatedWidgets } : page
      );

      const submitData: any = {
        ...dashboard,
        pages: updatedPages
      };

      const { uuid, ...rest } = submitData;
      setDashboard(rest);
    };

    const items: MenuProps['items'] = [
      {
        label: (
          <div>
            <EditWidget
              pageIndex={pageIndex}
              widgetIndex={widgetIndex}
              dashboard={dashboard}
              setDashboard={setDashboard}
            />
          </div>
        ),
        key: '0',
        icon: <RiEditLine />
      },
      {
        label: <div>{t('Delete')}</div>,
        key: '1',
        icon: <RiDeleteBin6Line color="red" />,
        onClick: deleteWidget
      }
    ];

    return (
      <Styled ref={ref} {...rest}>
        <>
          <Flex gap={8} align="center" justify="space-between" className="top">
            <Title
              className="title"
              style={{
                width: '100%',
                cursor: isEdit ? 'pointer' : 'default'
              }}>
              {title}
            </Title>
            <Flex align="center" gap={'middle'}>
              <Dropdown menu={{ items }} trigger={['click']}>
                <a
                  style={{ display: 'flex', alignItems: 'center' }}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsEdit(true);
                  }}>
                  <RiSettings4Line />
                </a>
              </Dropdown>
            </Flex>
          </Flex>

          <div className="content">{children}</div>
        </>
      </Styled>
    );
  }
);

export default CardWrapper;

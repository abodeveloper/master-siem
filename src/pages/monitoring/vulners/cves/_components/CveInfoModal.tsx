import { DownOutlined, FileDoneOutlined, SendOutlined } from '@ant-design/icons';
import { Dropdown, Flex, MenuProps, Modal, Spin, Tag } from 'antd';
import ApiService from 'api/ApiService';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import { get } from 'lodash';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import toast from 'services/notification/toast';
import styled from 'styled-components';

const StyledElement = styled(Modal)`
  .ant-modal-header .ant-modal-title .anticon {
    color: ${(props) => props.theme.colors.colorPrimary};
    font-size: 20px;
  }

  .ant-modal-body {
    padding: 20px 0;
  }
`;

interface CustomModalConfirmProps {
  name?: string;
  source?: string;
  title?: string;
  width?: number;
  onOk?: () => void;
  onCancel?: () => void;
}

const CveInfoModal: React.FC<CustomModalConfirmProps> = ({
  title,
  name,
  source,
  width = 1200,
  onOk,
  onCancel
}) => {
  const { t } = useTranslation();

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isQueryEnabled, setIsQueryEnabled] = useState(false);

  const source_id = get(source, 'id', '');

  const { data, isLoading } = useQuery({
    queryKey: ['cve-one', isQueryEnabled, source],
    queryFn: () =>
      ApiService.AnyRequest('nmap_v2.cve_source_info', {
        source_id: source_id
      }),
    enabled: Boolean(source && isQueryEnabled),
    onSuccess: (data) => {
      if (!data) {
        toast.setMessage(t('Not found CVE !')).error();
      } else {
        setIsModalVisible(true);
      }
    }
  });

  const showModal = () => {
    if (source) {
      setIsQueryEnabled(true);
    }
  };

  const handleOk = () => {
    onOk?.();
    setIsModalVisible(false);
  };

  const handleCancel = () => {
    onCancel?.();
    setIsModalVisible(false);
    setIsQueryEnabled(false);
  };

  const handleInsertToChat = () => {
    if (typeof window.insertToChat === 'function' && source_id) {
      window.insertToChat(source_id);
    } else {
      toast.setMessage('Chat ishlamayapti yoki aniqlanmagan.').warning();
    }
  };

  const menuItems: MenuProps['items'] = [
    {
      key: 'view',
      label: (
        <>
          <FileDoneOutlined style={{ marginRight: 6 }} />
          {t('View CVE Info')}
        </>
      ),
      disabled: !source_id || !source,
      onClick: showModal
    },
    {
      key: 'chat',
      label: (
        <>
          <SendOutlined style={{ marginRight: 6 }} />
          {t('Send to Chat')}
        </>
      ),
      onClick: handleInsertToChat
    }
  ];

  const TriggerElement = isLoading ? (
    <Tag
      icon={<Spin size="small" />}
      color="processing"
      style={{ opacity: 0.5, cursor: 'not-allowed', pointerEvents: 'none' }}>
      {name}
    </Tag>
  ) : (
    <Dropdown menu={{ items: menuItems }} trigger={['click']}>
      <Tag
        color={source && source_id ? 'processing' : 'default'}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 4
        }}>
        {name}
        <DownOutlined style={{ fontSize: 10, marginLeft: '5px' }} />
      </Tag>
    </Dropdown>
  );

  const DATA = useMemo(() => {
    const URL = get(data, 'preferences.URL', []);

    return [
      { parameter: t('ID'), value: get(data, 'id') },
      { parameter: t('Name'), value: get(data, 'name') },
      { parameter: t('Description'), value: get(data, 'description') },
      { parameter: t('References'), value: get(data, 'references') },
      {
        parameter: t('Preferences'),
        value: (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {URL.map((item, index) => (
              <a target="_blank" href={item}>
                {item}
              </a>
            ))}
          </div>
        )
      },
      { parameter: t('Phase'), value: get(data, 'phase') },
      { parameter: t('Votes'), value: get(data, 'votes') },
      { parameter: t('Comments'), value: get(data, 'comments') },
      { parameter: t('Status'), value: get(data, 'status') }
    ];
  }, [data, t]);

  const DATA_COLUMNS = useMemo(() => {
    return [
      { title: t('Parameter'), dataIndex: 'parameter', width: '25%' },
      { title: t('Value'), dataIndex: 'value' }
    ];
  }, [t]);

  return (
    <>
      {TriggerElement}

      <StyledElement
        title={
          <Flex align="center" gap="middle">
            <FileDoneOutlined />
            {title || t('CVE info')}
          </Flex>
        }
        open={isModalVisible}
        onCancel={handleCancel}
        width={width}
        footer={[
          <CustomButton key="ok" type="primary" onClick={handleOk} loading={isLoading}>
            {t('OK')}
          </CustomButton>
        ]}>
        <CustomDataTable rowKey={'id'} columns={DATA_COLUMNS} dataSource={DATA} />
      </StyledElement>
    </>
  );
};

export default CveInfoModal;

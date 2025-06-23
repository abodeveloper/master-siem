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
  cve_id?: string;
  source?: string;
  title?: string;
  width?: number;
  onOk?: () => void;
  onCancel?: () => void;
}

const CveInfoModal: React.FC<CustomModalConfirmProps> = ({
  title,
  cve_id,
  source,
  width = 1200,
  onOk,
  onCancel
}) => {
  const { t } = useTranslation();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isQueryEnabled, setIsQueryEnabled] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ['cve-one', cve_id, isQueryEnabled, source],
    queryFn: () =>
      ApiService.AnyRequest('nmap.search_cve', {
        cve_name: cve_id
      }),
    enabled: Boolean(source && isQueryEnabled && cve_id),
    onSuccess: (data) => {
      if (!data) {
        toast.setMessage(t('Not found CVE !')).error();
      } else {
        setIsModalVisible(true);
      }
    }
  });

  const showModal = () => {
    if (source && cve_id) {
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
    if (typeof window.insertToChat === 'function' && cve_id) {
      window.insertToChat(cve_id);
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
      disabled: !cve_id || !source,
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
      {cve_id}
    </Tag>
  ) : (
    <Dropdown menu={{ items: menuItems }} trigger={['click']}>
      <Tag
        color={source && cve_id ? 'processing' : 'default'}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 4
        }}>
        {cve_id}
        <DownOutlined style={{ fontSize: 10, marginLeft: '5px' }} />
      </Tag>
    </Dropdown>
  );

  const DATA = useMemo(() => {
    return [
      { parameter: t('ID', { ns: 'monitoring' }), value: get(data, 'id') },
      { parameter: t('Name', { ns: 'monitoring' }), value: get(data, 'name') },
      { parameter: t('Description', { ns: 'monitoring' }), value: get(data, 'description') },
      { parameter: t('References', { ns: 'monitoring' }), value: get(data, 'references') },
      { parameter: t('Phase', { ns: 'monitoring' }), value: get(data, 'phase') },
      { parameter: t('Votes', { ns: 'monitoring' }), value: get(data, 'votes') },
      { parameter: t('Comments', { ns: 'monitoring' }), value: get(data, 'comments') },
      { parameter: t('Status', { ns: 'monitoring' }), value: get(data, 'status') }
    ];
  }, [data, t]);

  const DATA_COLUMNS = useMemo(() => {
    return [
      { title: t('Parameter', { ns: 'monitoring' }), dataIndex: 'parameter', width: '25%' },
      { title: t('Value', { ns: 'monitoring' }), dataIndex: 'value' }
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

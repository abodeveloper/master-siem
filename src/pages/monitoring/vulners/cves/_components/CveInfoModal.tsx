import { FileDoneOutlined } from '@ant-design/icons';
import { Flex, Modal, Spin, Tag } from 'antd';
import ApiService from 'api/ApiService';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import { get } from 'lodash';
import React, { ReactElement, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import toast from 'services/notification/toast';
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
  trigger?: ReactElement;
  title?: string;
  cve_id?: string;
  width?: number;
  onOk?: () => void;
  onCancel?: () => void;
}

const CveInfoModal: React.FC<CustomModalConfirmProps> = ({
  title,
  cve_id,
  trigger = (
    <Tag
      color={cve_id?.includes('CVE') ? 'processing' : ''}
      style={{ cursor: cve_id?.includes('CVE') ? 'pointer' : 'default' }}>
      {cve_id}
    </Tag>
  ),
  width = 1200,
  onOk,
  onCancel
}) => {
  const { t } = useTranslation();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isQueryEnabled, setIsQueryEnabled] = useState(false); // useQuery ni boshqarish uchun holat

  const { data, isLoading } = useQuery({
    queryKey: ['cve-one', cve_id, isQueryEnabled],
    queryFn: () =>
      ApiService.AnyRequest('nmap.search_cve', {
        cve_name: cve_id
      }),
    enabled: cve_id?.includes('CVE') && isQueryEnabled && !!cve_id, // Faqat isQueryEnabled true va cve_id bo'lganda fetch qilish
    onSuccess: (data) => {
      if (!data) {
        // Agar data null yoki undefined bo'lsa, notification chiqarish
        toast.setMessage(t('Not found CVE !')).setDesc('').error();
      } else {
        // Aks holda, modalni ochish
        setIsModalVisible(true);
      }
    }
  });

  const showModal = () => {
    if (cve_id) {
      setIsQueryEnabled(true); // useQuery ni ishga tushirish
    }
  };

  const handleOk = () => {
    if (onOk) {
      onOk();
    }
    setIsModalVisible(false);
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
    setIsModalVisible(false);
    setIsQueryEnabled(false); // Modal yopilganda useQuery ni o'chirish
  };

  const TriggerElement = React.cloneElement(trigger, {
    onClick: showModal
  });

  // DATA ni useMemo bilan optimallashtiramiz
  const DATA = useMemo(() => {
    return [
      {
        parameter: t('ID', { ns: 'monitoring' }),
        value: <>{get(data, 'id')}</>
      },
      {
        parameter: t('Name', { ns: 'monitoring' }),
        value: <>{get(data, 'name')}</>
      },
      {
        parameter: t('Description', { ns: 'monitoring' }),
        value: <>{get(data, 'description')}</>
      },
      {
        parameter: t('References', { ns: 'monitoring' }),
        value: <>{get(data, 'references')}</>
      },
      {
        parameter: t('Phase', { ns: 'monitoring' }),
        value: <>{get(data, 'phase')}</>
      },
      {
        parameter: t('Votes', { ns: 'monitoring' }),
        value: <>{get(data, 'votes')}</>
      },
      {
        parameter: t('Comments', { ns: 'monitoring' }),
        value: <>{get(data, 'comments')}</>
      },
      {
        parameter: t('Status', { ns: 'monitoring' }),
        value: <>{get(data, 'status')}</>
      }
    ];
  }, [data, t]); // data yoki t o'zgarganda qayta hisoblash

  const DATA_COLUMNS = useMemo(() => {
    return [
      {
        title: t('Parameter', { ns: 'monitoring' }),
        dataIndex: 'parameter',
        width: '10%'
      },
      {
        title: t('Value', { ns: 'monitoring' }),
        dataIndex: 'value'
      }
    ];
  }, [t]); // t o'zgarganda qayta hisoblash

  return (
    <>
      {isLoading ? (
        <Tag
          icon={<Spin size="small" style={{ marginRight: '5px' }} />} // Spin komponenti orqali loading effekti
          color="processing"
          style={{
            opacity: 0.5, // Yorqinligi pasaytirish
            cursor: 'not-allowed', // Kursor not-allowed qilish
            pointerEvents: 'none' // Kliklarni bloklash
          }}>
          {cve_id}
        </Tag>
      ) : (
        TriggerElement
      )}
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
          <CustomButton
            key="ok"
            type="primary"
            onClick={handleOk}
            disabled={isLoading}
            loading={isLoading}>
            {t('OK')}
          </CustomButton>
        ]}>
        <>
          <CustomDataTable rowKey={'id'} columns={DATA_COLUMNS} dataSource={DATA} />
        </>
      </StyledElement>
    </>
  );
};

export default CveInfoModal;

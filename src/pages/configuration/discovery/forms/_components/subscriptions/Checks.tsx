import { Button, Flex, Modal, Table } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import { t } from 'i18next';
import { useEffect, useState } from 'react';
import { getLabelFromValue } from 'utils/helper';
import ChecksForm from './ChecksForm';

const Checks = ({ setValue, defaultData }: { setValue: any; defaultData: any[] }) => {
  const [data, setData] = useState<any[]>(defaultData);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);

  // useEffect(() => {
  //   setData(defaultData);
  // }, [defaultData]);

  const handleEdit = (index: number) => {
    setEditingIndex(index);
    setIsModalVisible(true);
  };

  const handleDelete = (index: number) => {
    setData((prevData) => prevData.filter((_, i) => i !== index));
  };

  const handleSubmit = (values: any) => {
    if (editingIndex !== null) {
      handleUpdate(values);
    } else {
      handleAdd(values);
    }
    setEditingIndex(null);
  };

  const handleUpdate = (values: any) => {
    setData((prevData) => prevData.map((item, i) => (i === editingIndex ? values : item)));
    setIsModalVisible(false);
  };

  const handleAdd = (values: any) => {
    setData((prevData) => [...prevData, { ...values }]);
    setIsModalVisible(false);
  };

  const openAddModal = () => {
    setEditingIndex(null);
    setIsModalVisible(true);
  };

  const closeAddModal = () => {
    setEditingIndex(null);
    setIsModalVisible(false);
  };

  const columns = [
    {
      title: t('Type', { ns: 'reports' }),
      dataIndex: 'type',
      render: (value: string) => {
        return <>{getLabelFromValue(CHECK_TYPE_OPTIONS, value)}</>;
      }
    },
    {
      title: t('Actions', { ns: 'reports' }),
      width: '100px',
      render: (_, record: any, index: number) => (
        <Flex gap={'middle'}>
          <Button size="small" onClick={() => handleEdit(index)}>
            {t('Edit')}
          </Button>
          <Button size="small" danger onClick={() => handleDelete(index)}>
            {t('Delete')}
          </Button>
        </Flex>
      )
    }
  ];

  const CHECK_TYPE_OPTIONS = [
    { label: 'SSH', value: '0' },
    { label: 'LDAP', value: '1' },
    { label: 'SMTP', value: '2' },
    { label: 'FTP', value: '3' },
    { label: 'HTTP', value: '4' },
    { label: 'POP', value: '5' },
    { label: 'NNTP', value: '6' },
    { label: 'IMAP', value: '7' },
    { label: 'TCP', value: '8' },
    { label: 'Zabbix agent', value: '9' },
    { label: 'SNMPv1 agent', value: '10' },
    { label: 'SNMPv2 agent', value: '11' },
    { label: 'ICMP ping', value: '12' },
    { label: 'SNMPv3 agent', value: '13' },
    { label: 'HTTPS', value: '14' },
    { label: 'Telnet', value: '15' }
  ];

  useEffect(() => {
    const updatedData = [...data];
    setValue('dchecks', updatedData);
  }, [data]);

  return (
    <Flex vertical gap={'large'}>
      <Table
        columns={columns}
        bordered={true}
        dataSource={data}
        rowKey="usrgrpid"
        pagination={false}
        footer={() => (
          <Flex gap={'large'}>
            <CustomButton size={'middle'} type="primary" onClick={openAddModal}>
              {t('Add')}
            </CustomButton>
          </Flex>
        )}
      />
      <Modal
        title={editingIndex !== null ? t('Edit', { ns: 'reports' }) : t('Add', { ns: 'reports' })}
        width={450}
        open={isModalVisible}
        footer={null}
        onCancel={closeAddModal}>
        <ChecksForm
          defaultValues={editingIndex !== null ? data[editingIndex] : null}
          readOnly={false}
          onSubmit={handleSubmit}
          onCancel={closeAddModal}
          CHECK_TYPE_OPTIONS={CHECK_TYPE_OPTIONS}
        />
      </Modal>
    </Flex>
  );
};

export default Checks;

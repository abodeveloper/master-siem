import { Button, Flex, Modal, Table } from 'antd';
import { UserMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import useOptions from 'hooks/api/useOptions';
import { t } from 'i18next';
import { useEffect, useState } from 'react';
import { getLabelFromValue } from 'utils/helper';
import UsersForm from './UsersForm';

const Users = ({ setValue, defaultData }: { setValue: any; defaultData: any[] }) => {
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
      title: t('Recipient', { ns: 'reports' }),
      dataIndex: 'userid',
      render: (value: string) => {
        return <>{getLabelFromValue(userOptions, value)}</>;
      }
    },
    {
      title: t('Generate report by', { ns: 'reports' }),
      dataIndex: 'access_userid',
      render: (value: string) => {
        return <>{getLabelFromValue(GENERATE_REPORT_BY_OPTIONS, value)}</>;
      }
    },
    {
      title: t('Status', { ns: 'reports' }),
      dataIndex: 'exclude',
      render: (value: string) => {
        return <>{getLabelFromValue(STATUS_OPTIONS, value)}</>;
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

  const { options: userOptions } = useOptions({
    method: UserMethods.userGet,
    params: {},
    options: { label: 'username', value: 'userid' }
  });

  const GENERATE_REPORT_BY_OPTIONS = [
    {
      label: t('Current user', { ns: 'reports' }),
      value: '0'
    },
    {
      label: t('Recipient', { ns: 'reports' }),
      value: '1'
    }
  ];

  const STATUS_OPTIONS = [
    {
      label: t('Include', { ns: 'reports' }),
      value: '0'
    },
    {
      label: t('Exclude', { ns: 'reports' }),
      value: '1'
    }
  ];

  useEffect(() => {
    const updatedData = [...data];
    setValue('users', updatedData);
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
              {t('Add user')}
            </CustomButton>
          </Flex>
        )}
      />
      <Modal
        title={
          editingIndex !== null
            ? t('Edit Subscription', { ns: 'reports' })
            : t('Add Subscription', { ns: 'reports' })
        }
        width={450}
        open={isModalVisible}
        footer={null}
        onCancel={closeAddModal}>
        <UsersForm
          defaultValues={editingIndex !== null ? data[editingIndex] : null}
          readOnly={false}
          onSubmit={handleSubmit}
          onCancel={closeAddModal}
          userOptions={userOptions}
          GENERATE_REPORT_BY_OPTIONS={GENERATE_REPORT_BY_OPTIONS}
          STATUS_OPTIONS={STATUS_OPTIONS}
        />
      </Modal>
    </Flex>
  );
};

export default Users;

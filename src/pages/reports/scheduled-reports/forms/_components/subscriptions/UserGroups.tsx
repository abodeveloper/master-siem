import { Button, Flex, Modal, Table } from 'antd';
import { UserGroupMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import useOptions from 'hooks/api/useOptions';
import { t } from 'i18next';
import { useEffect, useState } from 'react';
import { getLabelFromValue } from 'utils/helper';
import UserGroupsForm from './userGroupsForm';

const UserGroups = ({ setValue, defaultData }: { setValue: any; defaultData: any[] }) => {
  const [data, setData] = useState<any[]>(defaultData);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);

  useEffect(() => {
    setData(defaultData);
  }, [defaultData]);

  const handleEdit = (index: number) => {
    setEditingIndex(index);
    setIsModalVisible(true);
  };

  const handleDelete = (index: number) => {
    setData((prevData) => prevData.filter((_, i) => i !== index));
    const DATA = [...data];
    setValue('user_groups', DATA);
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
      dataIndex: 'usrgrpid',
      render: (value: string) => {
        return <>{getLabelFromValue(userGroupOptions, value)}</>;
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

  const { options: userGroupOptions } = useOptions({
    method: UserGroupMethods.userGroupGet,
    params: {},
    options: { label: 'name', value: 'usrgrpid' }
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

  useEffect(() => {
    const updatedData = [...data];
    setValue('user_groups', updatedData);
  }, [data]);

  return (
    <Flex vertical gap={'large'}>
      <Table
        columns={columns}
        dataSource={data}
        rowKey="usrgrpid"
        pagination={false}
        bordered={true}
        footer={() => (
          <Flex gap={'large'}>
            <CustomButton size={'middle'} type="primary" onClick={openAddModal}>
              {t('Add user group')}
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
        <UserGroupsForm
          defaultValues={editingIndex !== null ? data[editingIndex] : null}
          readOnly={false}
          onSubmit={handleSubmit}
          onCancel={closeAddModal}
          userGroupOptions={userGroupOptions}
          GENERATE_REPORT_BY_OPTIONS={GENERATE_REPORT_BY_OPTIONS}
        />
      </Modal>
    </Flex>
  );
};

export default UserGroups;

import { Card, Col, Flex, Form, Row } from 'antd';
import { UserGroupMethods, UserMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import useOptions from 'hooks/api/useOptions';
import React from 'react';
import { Controller, useFieldArray, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus, getValidationStatusForArray } from 'utils/helper';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const SharingForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors }
  } = useFormContext();

  const { options: usersOptions } = useOptions({
    method: UserMethods.userGet,
    params: {},
    options: { label: 'name', value: 'userid' }
  });

  const { options: userGroupsOptions } = useOptions({
    method: UserGroupMethods.userGroupGet,
    params: {},
    options: { label: 'name', value: 'usrgrpid' }
  });

  const {
    fields: userGroupFields,
    append: appendUserGroup,
    remove: removeUserGroup
  } = useFieldArray({
    control,
    name: 'userGroups'
  });

  const {
    fields: userFields,
    append: appendUser,
    remove: removeUser
  } = useFieldArray({
    control,
    name: 'users'
  });

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item
                label={t('Type', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'private')}
                required={false}>
                <Controller
                  name="private"
                  control={control}
                  render={({ field }) => (
                    <CustomRadioButtons
                      {...field}
                      options={[
                        {
                          label: t('Private', { ns: 'monitoring' }),
                          value: '1'
                        },
                        {
                          label: t('Public', { ns: 'monitoring' }),
                          value: '0'
                        }
                      ]}
                      disabled={readOnly}
                    />
                  )}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Card>
                <Form.Item
                  label={t('List of user group shares', { ns: 'monitoring' })}
                  required={false}>
                  <Flex vertical gap={'large'} style={{ marginTop: '15px' }}>
                    <Row gutter={[20, 20]}>
                      <Col span={10}>{t('User groups')}</Col>
                      <Col span={10}>{t('Permissions')}</Col>
                      <Col span={3}>{t('Action')}</Col>
                    </Row>
                    <Row gutter={[20, 20]}>
                      {userGroupFields.map((item, index) => {
                        return (
                          <React.Fragment key={`${JSON.stringify(item)}`}>
                            <Col span={10}>
                              <Form.Item
                                {...getValidationStatusForArray(
                                  errors,
                                  'userGroups',
                                  index,
                                  'usrgrpid'
                                )}
                                required={true}>
                                <Controller
                                  name={`userGroups.${index}.usrgrpid`}
                                  control={control}
                                  render={({ field }) => {
                                    // Formadagi tanlangan userGroupId larni olish
                                    const selectedUserGroupIds =
                                      watch('userGroups')?.map((item: any) => item.usrgrpid) || [];

                                    // Joriy tanlangan option va tanlanmaganlarni birlashtirish
                                    const filteredOptions = [
                                      ...(userGroupsOptions || []).filter(
                                        (opt) =>
                                          !selectedUserGroupIds.includes(opt.value) ||
                                          opt.value === field.value // Tanlanmagan yoki joriy tanlangan
                                      )
                                    ];
                                    return (
                                      <CustomSelect
                                        {...field}
                                        options={filteredOptions} // Filtrlangan optionlarni ko'rsatish
                                        disabled={readOnly}
                                      />
                                    );
                                  }}
                                />
                              </Form.Item>
                            </Col>

                            <Col span={10}>
                              <Form.Item
                                {...getValidationStatusForArray(
                                  errors,
                                  'userGroups',
                                  index,
                                  'permission'
                                )}
                                required={true}>
                                <Controller
                                  name={`userGroups.${index}.permission`}
                                  control={control}
                                  render={({ field }) => (
                                    <CustomRadioButtons
                                      {...field}
                                      options={[
                                        {
                                          label: t('Read-only', { ns: 'monitoring' }),
                                          value: '2'
                                        },
                                        {
                                          label: t('Read-write', { ns: 'monitoring' }),
                                          value: '3'
                                        }
                                      ]}
                                      disabled={readOnly}
                                    />
                                  )}
                                />
                              </Form.Item>
                            </Col>
                            <Col span={3}>
                              <Flex align="center" style={{ height: '100%' }}>
                                <CustomButton
                                  danger
                                  size="small"
                                  onClick={() => removeUserGroup(index)}
                                  disabled={readOnly}>
                                  {t('Remove')}
                                </CustomButton>
                              </Flex>
                            </Col>
                          </React.Fragment>
                        );
                      })}
                      <Col span={24}>
                        <CustomButton
                          type="primary"
                          size="small"
                          onClick={() => appendUserGroup({ permission: '2' })}
                          disabled={readOnly}>
                          {t('Add')}
                        </CustomButton>
                      </Col>
                    </Row>
                  </Flex>
                </Form.Item>
              </Card>
            </Col>
          </Row>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Card>
                <Form.Item label={t('List of user shares', { ns: 'monitoring' })} required={false}>
                  <Flex vertical gap={'large'} style={{ marginTop: '15px' }}>
                    <Row gutter={[20, 20]}>
                      <Col span={10}>{t('Users')}</Col>
                      <Col span={10}>{t('Permissions')}</Col>
                      <Col span={3}>{t('Action')}</Col>
                    </Row>
                    <Row gutter={[20, 20]}>
                      {userFields.map((item, index) => {
                        return (
                          <React.Fragment key={`${JSON.stringify(item)}`}>
                            <Col span={10}>
                              <Form.Item
                                {...getValidationStatusForArray(errors, 'users', index, 'userid')}
                                required={true}>
                                <Controller
                                  name={`users.${index}.userid`}
                                  control={control}
                                  render={({ field }) => {
                                    // Formadagi tanlangan userGroupId larni olish
                                    const selectedUserIds =
                                      watch('users')?.map((item: any) => item.userid) || [];

                                    // Joriy tanlangan option va tanlanmaganlarni birlashtirish
                                    const filteredOptions = [
                                      ...(usersOptions || []).filter(
                                        (opt) =>
                                          !selectedUserIds.includes(opt.value) ||
                                          opt.value === field.value // Tanlanmagan yoki joriy tanlangan
                                      )
                                    ];
                                    return (
                                      <CustomSelect
                                        {...field}
                                        options={filteredOptions} // Filtrlangan optionlarni ko'rsatish
                                        disabled={readOnly}
                                      />
                                    );
                                  }}
                                />
                              </Form.Item>
                            </Col>

                            <Col span={10}>
                              <Form.Item
                                {...getValidationStatusForArray(
                                  errors,
                                  'users',
                                  index,
                                  'permission'
                                )}
                                required={true}>
                                <Controller
                                  name={`users.${index}.permission`}
                                  control={control}
                                  render={({ field }) => (
                                    <CustomRadioButtons
                                      {...field}
                                      options={[
                                        {
                                          label: t('Read-only', { ns: 'monitoring' }),
                                          value: '2'
                                        },
                                        {
                                          label: t('Read-write', { ns: 'monitoring' }),
                                          value: '3'
                                        }
                                      ]}
                                      disabled={readOnly}
                                    />
                                  )}
                                />
                              </Form.Item>
                            </Col>
                            <Col span={3}>
                              <Flex align="center" style={{ height: '100%' }}>
                                <CustomButton
                                  danger
                                  size="small"
                                  onClick={() => removeUser(index)}
                                  disabled={readOnly}>
                                  {t('Remove')}
                                </CustomButton>
                              </Flex>
                            </Col>
                          </React.Fragment>
                        );
                      })}
                      <Col span={24}>
                        <CustomButton
                          type="primary"
                          size="small"
                          onClick={() => appendUser({ permission: '2' })}
                          disabled={readOnly}>
                          {t('Add')}
                        </CustomButton>
                      </Col>
                    </Row>
                  </Flex>
                </Form.Item>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
};

export default SharingForm;

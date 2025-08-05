import { Col, Form, Row } from 'antd';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomTextarea from 'components/form-elements/custom-textarea/CustomTextarea';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const InventoryForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors }
  } = useFormContext();

  const INVENTORY_MODES = [
    {
      label: t('Disabled'),
      value: '-1'
    },
    {
      label: t('Manual'),
      value: '0'
    },
    {
      label: t('Automatic'),
      value: '1'
    }
  ];

  const disabledInput = watch('inventory_mode') === '-1';

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Form.Item
            label={t('Inventory mode')}
            {...getValidationStatus(errors, 'inventory_mode')}
            required={false}>
            <Controller
              name="inventory_mode"
              control={control}
              render={({ field }) => (
                <CustomRadioButtons {...field} options={INVENTORY_MODES} disabled={readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item label={t('Type')} {...getValidationStatus(errors, 'type')} required={false}>
            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Type (Full details)')}
            {...getValidationStatus(errors, 'type_full')}
            required={false}>
            <Controller
              name="type_full"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item label={t('Name')} {...getValidationStatus(errors, 'name')} required={false}>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item label={t('Alias')} {...getValidationStatus(errors, 'alias')} required={false}>
            <Controller
              name="alias"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item label={t('OS')} {...getValidationStatus(errors, 'os')} required={false}>
            <Controller
              name="os"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('OS (Full details)')}
            {...getValidationStatus(errors, 'os_full')}
            required={false}>
            <Controller
              name="os_full"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('OS (Short)')}
            {...getValidationStatus(errors, 'os_short')}
            required={false}>
            <Controller
              name="os_short"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Serial number A')}
            {...getValidationStatus(errors, 'serialno_a')}
            required={false}>
            <Controller
              name="serialno_a"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Serial number B')}
            {...getValidationStatus(errors, 'serialno_b')}
            required={false}>
            <Controller
              name="serialno_b"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item label={t('Tag')} {...getValidationStatus(errors, 'tag')} required={false}>
            <Controller
              name="tag"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Asset tag')}
            {...getValidationStatus(errors, 'asset_tag')}
            required={false}>
            <Controller
              name="asset_tag"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('MAC address A')}
            {...getValidationStatus(errors, 'macaddress_a')}
            required={false}>
            <Controller
              name="macaddress_a"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('MAC address B')}
            {...getValidationStatus(errors, 'macaddress_b')}
            required={false}>
            <Controller
              name="macaddress_b"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Hardware')}
            {...getValidationStatus(errors, 'hardware')}
            required={false}>
            <Controller
              name="hardware"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Hardware (Full details)')}
            {...getValidationStatus(errors, 'hardware_full')}
            required={false}>
            <Controller
              name="hardware_full"
              control={control}
              render={({ field }) => (
                <CustomTextarea {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Software')}
            {...getValidationStatus(errors, 'software')}
            required={false}>
            <Controller
              name="software"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Software (Full details)')}
            {...getValidationStatus(errors, 'software_full')}
            required={false}>
            <Controller
              name="software_full"
              control={control}
              render={({ field }) => (
                <CustomTextarea {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Software application A')}
            {...getValidationStatus(errors, 'software_app_a')}
            required={false}>
            <Controller
              name="software_app_a"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Software application B')}
            {...getValidationStatus(errors, 'software_app_b')}
            required={false}>
            <Controller
              name="software_app_b"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Software application C')}
            {...getValidationStatus(errors, 'software_app_c')}
            required={false}>
            <Controller
              name="software_app_c"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Software application D')}
            {...getValidationStatus(errors, 'software_app_d')}
            required={false}>
            <Controller
              name="software_app_d"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Software application E')}
            {...getValidationStatus(errors, 'software_app_e')}
            required={false}>
            <Controller
              name="software_app_e"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Contact')}
            {...getValidationStatus(errors, 'contact')}
            required={false}>
            <Controller
              name="contact"
              control={control}
              render={({ field }) => (
                <CustomTextarea {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Location')}
            {...getValidationStatus(errors, 'location')}
            required={false}>
            <Controller
              name="location"
              control={control}
              render={({ field }) => (
                <CustomTextarea {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Location latitude')}
            {...getValidationStatus(errors, 'location_lat')}
            required={false}>
            <Controller
              name="location_lat"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Location longitude')}
            {...getValidationStatus(errors, 'location_lon')}
            required={false}>
            <Controller
              name="location_lon"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item label={t('Notes')} {...getValidationStatus(errors, 'notes')} required={false}>
            <Controller
              name="notes"
              control={control}
              render={({ field }) => (
                <CustomTextarea {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Chassis')}
            {...getValidationStatus(errors, 'shassis')}
            required={false}>
            <Controller
              name="shassis"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item label={t('Model')} {...getValidationStatus(errors, 'model')} required={false}>
            <Controller
              name="model"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('HW architecture')}
            {...getValidationStatus(errors, 'hw_arch')}
            required={false}>
            <Controller
              name="hw_arch"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Vendor')}
            {...getValidationStatus(errors, 'vendor')}
            required={false}>
            <Controller
              name="vendor"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Contract number')}
            {...getValidationStatus(errors, 'contract_number')}
            required={false}>
            <Controller
              name="contract_number"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Installer name')}
            {...getValidationStatus(errors, 'installer_name')}
            required={false}>
            <Controller
              name="installer_name"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Installer name')}
            {...getValidationStatus(errors, 'installer_name')}
            required={false}>
            <Controller
              name="installer_name"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Deployment status')}
            {...getValidationStatus(errors, 'deployment_status')}
            required={false}>
            <Controller
              name="deployment_status"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item label={t('URL A')} {...getValidationStatus(errors, 'url_a')} required={false}>
            <Controller
              name="url_a"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item label={t('URL B')} {...getValidationStatus(errors, 'url_b')} required={false}>
            <Controller
              name="url_b"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item label={t('URL C')} {...getValidationStatus(errors, 'url_c')} required={false}>
            <Controller
              name="url_c"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Host networks')}
            {...getValidationStatus(errors, 'host_networks')}
            required={false}>
            <Controller
              name="host_networks"
              control={control}
              render={({ field }) => (
                <CustomTextarea {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Host subnet mask')}
            {...getValidationStatus(errors, 'host_netmask')}
            required={false}>
            <Controller
              name="host_netmask"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Host router')}
            {...getValidationStatus(errors, 'host_router')}
            required={false}>
            <Controller
              name="host_router"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('OOB IP address')}
            {...getValidationStatus(errors, 'oob_ip')}
            required={false}>
            <Controller
              name="oob_ip"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('OOB subnet mask')}
            {...getValidationStatus(errors, 'oob_netmask')}
            required={false}>
            <Controller
              name="oob_netmask"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('OOB router')}
            {...getValidationStatus(errors, 'oob_router')}
            required={false}>
            <Controller
              name="oob_router"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Date HW purchased')}
            {...getValidationStatus(errors, 'date_hw_purchase')}
            required={false}>
            <Controller
              name="date_hw_purchase"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Date HW installed')}
            {...getValidationStatus(errors, 'date_hw_install')}
            required={false}>
            <Controller
              name="date_hw_install"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Date HW  maintenance expires')}
            {...getValidationStatus(errors, 'date_hw_expiry')}
            required={false}>
            <Controller
              name="date_hw_expiry"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Date HW  decommissioned')}
            {...getValidationStatus(errors, 'date_hw_decomm')}
            required={false}>
            <Controller
              name="date_hw_decomm"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Site address A')}
            {...getValidationStatus(errors, 'site_address_a')}
            required={false}>
            <Controller
              name="site_address_a"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Site address B')}
            {...getValidationStatus(errors, 'site_address_b')}
            required={false}>
            <Controller
              name="site_address_b"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Site address C')}
            {...getValidationStatus(errors, 'site_address_c')}
            required={false}>
            <Controller
              name="site_address_c"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Site city')}
            {...getValidationStatus(errors, 'site_city')}
            required={false}>
            <Controller
              name="site_city"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Site state / province')}
            {...getValidationStatus(errors, 'site_state')}
            required={false}>
            <Controller
              name="site_state"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Site country')}
            {...getValidationStatus(errors, 'site_country')}
            required={false}>
            <Controller
              name="site_country"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Site ZIP / postal')}
            {...getValidationStatus(errors, 'site_zip')}
            required={false}>
            <Controller
              name="site_zip"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Site rack location')}
            {...getValidationStatus(errors, 'site_rack')}
            required={false}>
            <Controller
              name="site_rack"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Site notes')}
            {...getValidationStatus(errors, 'site_notes')}
            required={false}>
            <Controller
              name="site_notes"
              control={control}
              render={({ field }) => (
                <CustomTextarea {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Primary POC name')}
            {...getValidationStatus(errors, 'poc_1_name')}
            required={false}>
            <Controller
              name="poc_1_name"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Primary POC email')}
            {...getValidationStatus(errors, 'poc_1_email')}
            required={false}>
            <Controller
              name="poc_1_email"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Primary POC phone A')}
            {...getValidationStatus(errors, 'poc_1_phone_a')}
            required={false}>
            <Controller
              name="poc_1_phone_a"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Primary POC phone B')}
            {...getValidationStatus(errors, 'poc_1_phone_b')}
            required={false}>
            <Controller
              name="poc_1_phone_b"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Primary POC cell')}
            {...getValidationStatus(errors, 'poc_1_cell')}
            required={false}>
            <Controller
              name="poc_1_cell"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Primary POC screen name')}
            {...getValidationStatus(errors, 'poc_1_screen')}
            required={false}>
            <Controller
              name="poc_1_screen"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Primary POC notes')}
            {...getValidationStatus(errors, 'poc_1_notes')}
            required={false}>
            <Controller
              name="poc_1_notes"
              control={control}
              render={({ field }) => (
                <CustomTextarea {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Secondary POC name')}
            {...getValidationStatus(errors, 'poc_2_name')}
            required={false}>
            <Controller
              name="poc_2_name"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Secondary POC email')}
            {...getValidationStatus(errors, 'poc_2_email')}
            required={false}>
            <Controller
              name="poc_2_email"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Secondary POC phone A')}
            {...getValidationStatus(errors, 'poc_2_phone_a')}
            required={false}>
            <Controller
              name="poc_2_phone_a"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Secondary POC phone B')}
            {...getValidationStatus(errors, 'poc_2_phone_b')}
            required={false}>
            <Controller
              name="poc_2_phone_b"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Secondary POC cell')}
            {...getValidationStatus(errors, 'poc_2_cell')}
            required={false}>
            <Controller
              name="poc_2_cell"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Secondary POC screen name')}
            {...getValidationStatus(errors, 'poc_2_screen')}
            required={false}>
            <Controller
              name="poc_2_screen"
              control={control}
              render={({ field }) => (
                <CustomInput {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Secondary POC notes')}
            {...getValidationStatus(errors, 'poc_2_notes')}
            required={false}>
            <Controller
              name="poc_2_notes"
              control={control}
              render={({ field }) => (
                <CustomTextarea {...field} disabled={disabledInput || readOnly} />
              )}
            />
          </Form.Item>
        </Col>
      </Row>
    </>
  );
};

export default InventoryForm;

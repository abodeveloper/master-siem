import { Col, Form, Row } from 'antd';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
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
            label={t('Inventory mode', { ns: 'monitoring' })}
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
          <Form.Item
            label={t('Type', { ns: 'monitoring' })}
            {...getValidationStatus(errors, 'type')}
            required={false}>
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
            label={t('Type (Full details)', { ns: 'monitoring' })}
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
          <Form.Item
            label={t('Name', { ns: 'monitoring' })}
            {...getValidationStatus(errors, 'name')}
            required={false}>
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
          <Form.Item
            label={t('Alias', { ns: 'monitoring' })}
            {...getValidationStatus(errors, 'alias')}
            required={false}>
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
          <Form.Item
            label={t('OS', { ns: 'monitoring' })}
            {...getValidationStatus(errors, 'os')}
            required={false}>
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
            label={t('OS (Full details)', { ns: 'monitoring' })}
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
            label={t('OS (Short)', { ns: 'monitoring' })}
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
            label={t('Serial number A', { ns: 'monitoring' })}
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
            label={t('Serial number B', { ns: 'monitoring' })}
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
          <Form.Item
            label={t('Tag', { ns: 'monitoring' })}
            {...getValidationStatus(errors, 'tag')}
            required={false}>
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
            label={t('Asset tag', { ns: 'monitoring' })}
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
            label={t('MAC address A', { ns: 'monitoring' })}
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
            label={t('MAC address B', { ns: 'monitoring' })}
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
            label={t('Hardware', { ns: 'monitoring' })}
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
            label={t('Hardware (Full details)', { ns: 'monitoring' })}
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
            label={t('Software', { ns: 'monitoring' })}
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
            label={t('Software (Full details)', { ns: 'monitoring' })}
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
            label={t('Software application A', { ns: 'monitoring' })}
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
            label={t('Software application B', { ns: 'monitoring' })}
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
            label={t('Software application C', { ns: 'monitoring' })}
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
            label={t('Software application D', { ns: 'monitoring' })}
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
            label={t('Software application E', { ns: 'monitoring' })}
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
            label={t('Contact', { ns: 'monitoring' })}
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
            label={t('Location', { ns: 'monitoring' })}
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
            label={t('Location latitude', { ns: 'monitoring' })}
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
            label={t('Location longitude', { ns: 'monitoring' })}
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
          <Form.Item
            label={t('Notes', { ns: 'monitoring' })}
            {...getValidationStatus(errors, 'notes')}
            required={false}>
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
            label={t('Chassis', { ns: 'monitoring' })}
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
          <Form.Item
            label={t('Model', { ns: 'monitoring' })}
            {...getValidationStatus(errors, 'model')}
            required={false}>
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
            label={t('HW architecture', { ns: 'monitoring' })}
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
            label={t('Vendor', { ns: 'monitoring' })}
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
            label={t('Contract number', { ns: 'monitoring' })}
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
            label={t('Installer name', { ns: 'monitoring' })}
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
            label={t('Installer name', { ns: 'monitoring' })}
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
            label={t('Deployment status', { ns: 'monitoring' })}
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
          <Form.Item
            label={t('URL A', { ns: 'monitoring' })}
            {...getValidationStatus(errors, 'url_a')}
            required={false}>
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
          <Form.Item
            label={t('URL B', { ns: 'monitoring' })}
            {...getValidationStatus(errors, 'url_b')}
            required={false}>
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
          <Form.Item
            label={t('URL C', { ns: 'monitoring' })}
            {...getValidationStatus(errors, 'url_c')}
            required={false}>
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
            label={t('Host networks', { ns: 'monitoring' })}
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
            label={t('Host subnet mask', { ns: 'monitoring' })}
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
            label={t('Host router', { ns: 'monitoring' })}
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
            label={t('OOB IP address', { ns: 'monitoring' })}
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
            label={t('OOB subnet mask', { ns: 'monitoring' })}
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
            label={t('OOB router', { ns: 'monitoring' })}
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
            label={t('Date HW purchased', { ns: 'monitoring' })}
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
            label={t('Date HW installed', { ns: 'monitoring' })}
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
            label={t('Date HW  maintenance expires', { ns: 'monitoring' })}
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
            label={t('Date HW  decommissioned', { ns: 'monitoring' })}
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
            label={t('Site address A', { ns: 'monitoring' })}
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
            label={t('Site address B', { ns: 'monitoring' })}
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
            label={t('Site address C', { ns: 'monitoring' })}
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
            label={t('Site city', { ns: 'monitoring' })}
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
            label={t('Site state / province', { ns: 'monitoring' })}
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
            label={t('Site country', { ns: 'monitoring' })}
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
            label={t('Site ZIP / postal', { ns: 'monitoring' })}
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
            label={t('Site rack location', { ns: 'monitoring' })}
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
            label={t('Site notes', { ns: 'monitoring' })}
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
            label={t('Primary POC name', { ns: 'monitoring' })}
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
            label={t('Primary POC email', { ns: 'monitoring' })}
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
            label={t('Primary POC phone A', { ns: 'monitoring' })}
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
            label={t('Primary POC phone B', { ns: 'monitoring' })}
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
            label={t('Primary POC cell', { ns: 'monitoring' })}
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
            label={t('Primary POC screen name', { ns: 'monitoring' })}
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
            label={t('Primary POC notes', { ns: 'monitoring' })}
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
            label={t('Secondary POC name', { ns: 'monitoring' })}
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
            label={t('Secondary POC email', { ns: 'monitoring' })}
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
            label={t('Secondary POC phone A', { ns: 'monitoring' })}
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
            label={t('Secondary POC phone B', { ns: 'monitoring' })}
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
            label={t('Secondary POC cell', { ns: 'monitoring' })}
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
            label={t('Secondary POC screen name', { ns: 'monitoring' })}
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
            label={t('Secondary POC notes', { ns: 'monitoring' })}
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

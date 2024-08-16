import { useTranslation } from 'react-i18next';

const useAuditResourcesAndActions = () => {
  const { t } = useTranslation();

  const RESOURCE_TYPES = [
    { value: 'null', label: t('All', { ns: 'reports' }) },
    { value: '0', label: t('User', { ns: 'reports' }) },
    { value: '3', label: t('Media type', { ns: 'reports' }) },
    { value: '4', label: t('Host', { ns: 'reports' }) },
    { value: '5', label: t('Action', { ns: 'reports' }) },
    { value: '6', label: t('Graph', { ns: 'reports' }) },
    { value: '11', label: t('User group', { ns: 'reports' }) },
    { value: '13', label: t('Trigger', { ns: 'reports' }) },
    { value: '14', label: t('Host group', { ns: 'reports' }) },
    { value: '15', label: t('Item', { ns: 'reports' }) },
    { value: '16', label: t('Image', { ns: 'reports' }) },
    { value: '17', label: t('Value map', { ns: 'reports' }) },
    { value: '18', label: t('Service', { ns: 'reports' }) },
    { value: '19', label: t('Map', { ns: 'reports' }) },
    { value: '22', label: t('Web scenario', { ns: 'reports' }) },
    { value: '23', label: t('Discovery rule', { ns: 'reports' }) },
    { value: '25', label: t('Script', { ns: 'reports' }) },
    { value: '26', label: t('Proxy', { ns: 'reports' }) },
    { value: '27', label: t('Maintenance', { ns: 'reports' }) },
    { value: '28', label: t('Regular expression', { ns: 'reports' }) },
    { value: '29', label: t('Macro', { ns: 'reports' }) },
    { value: '30', label: t('Template', { ns: 'reports' }) },
    { value: '31', label: t('Trigger prototype', { ns: 'reports' }) },
    { value: '32', label: t('Icon mapping', { ns: 'reports' }) },
    { value: '33', label: t('Dashboard', { ns: 'reports' }) },
    { value: '34', label: t('Event correlation', { ns: 'reports' }) },
    { value: '35', label: t('Graph prototype', { ns: 'reports' }) },
    { value: '36', label: t('Item prototype', { ns: 'reports' }) },
    { value: '37', label: t('Host prototype', { ns: 'reports' }) },
    { value: '38', label: t('Autoregistration', { ns: 'reports' }) },
    { value: '39', label: t('Module', { ns: 'reports' }) },
    { value: '40', label: t('Settings', { ns: 'reports' }) },
    { value: '41', label: t('Housekeeping', { ns: 'reports' }) },
    { value: '42', label: t('Authentication', { ns: 'reports' }) },
    { value: '43', label: t('Template dashboard', { ns: 'reports' }) },
    { value: '44', label: t('User role', { ns: 'reports' }) },
    { value: '45', label: t('API token', { ns: 'reports' }) },
    { value: '46', label: t('Scheduled report', { ns: 'reports' }) },
    { value: '47', label: t('High availability node', { ns: 'reports' }) },
    { value: '48', label: t('SLA', { ns: 'reports' }) }
  ];

  const ACTIONS = [
    { value: '0', label: t('Add', { ns: 'reports' }) },
    { value: '1', label: t('Update', { ns: 'reports' }) },
    { value: '2', label: t('Delete', { ns: 'reports' }) },
    { value: '4', label: t('Logout', { ns: 'reports' }) },
    { value: '7', label: t('Execute', { ns: 'reports' }) },
    { value: '8', label: t('Login', { ns: 'reports' }) },
    { value: '9', label: t('Failed login', { ns: 'reports' }) },
    { value: '10', label: t('History clear', { ns: 'reports' }) }
  ];

  return {
    RESOURCE_TYPES,
    ACTIONS
  };
};

export default useAuditResourcesAndActions;

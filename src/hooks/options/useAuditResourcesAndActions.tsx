import { useTranslation } from 'react-i18next';

const useAuditResourcesAndActions = () => {
  const { t } = useTranslation();

  const RESOURCE_TYPES = [
    { value: 'null', label: t('All') },
    { value: '0', label: t('User') },
    { value: '3', label: t('Media type') },
    { value: '4', label: t('Host') },
    { value: '5', label: t('Action') },
    { value: '6', label: t('Graph') },
    { value: '11', label: t('User group') },
    { value: '13', label: t('Trigger') },
    { value: '14', label: t('Host group') },
    { value: '15', label: t('Item') },
    { value: '16', label: t('Image') },
    { value: '17', label: t('Value map') },
    { value: '18', label: t('Service') },
    { value: '19', label: t('Map') },
    { value: '22', label: t('Web scenario') },
    { value: '23', label: t('Discovery rule') },
    { value: '25', label: t('Script') },
    { value: '26', label: t('Proxy') },
    { value: '27', label: t('Maintenance') },
    { value: '28', label: t('Regular expression') },
    { value: '29', label: t('Macro') },
    { value: '30', label: t('Template') },
    { value: '31', label: t('Trigger prototype') },
    { value: '32', label: t('Icon mapping') },
    { value: '33', label: t('Dashboard') },
    { value: '34', label: t('Event correlation') },
    { value: '35', label: t('Graph prototype') },
    { value: '36', label: t('Item prototype') },
    { value: '37', label: t('Host prototype') },
    { value: '38', label: t('Autoregistration') },
    { value: '39', label: t('Module') },
    { value: '40', label: t('Settings') },
    { value: '41', label: t('Housekeeping') },
    { value: '42', label: t('Authentication') },
    { value: '43', label: t('Template dashboard') },
    { value: '44', label: t('User role') },
    { value: '45', label: t('API token') },
    { value: '46', label: t('Scheduled report') },
    { value: '47', label: t('High availability node') },
    { value: '48', label: t('SLA') }
  ];

  const ACTIONS = [
    { value: '0', label: t('Add') },
    { value: '1', label: t('Update') },
    { value: '2', label: t('Delete') },
    { value: '4', label: t('Logout') },
    { value: '7', label: t('Execute') },
    { value: '8', label: t('Login') },
    { value: '9', label: t('Failed login') },
    { value: '10', label: t('History clear') }
  ];

  return {
    RESOURCE_TYPES,
    ACTIONS
  };
};

export default useAuditResourcesAndActions;

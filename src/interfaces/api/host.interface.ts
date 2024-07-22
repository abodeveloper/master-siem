export interface HostInterface {
  hostid: string;
  proxy_hostid: string;
  host: string;
  status: string;
  disable_until: string;
  error: string;
  available: string;
  errors_from: string;
  lastaccess: string;
  ipmi_authtype: string;
  ipmi_privilege: string;
  ipmi_username: string;
  ipmi_password: string;
  ipmi_disable_until: string;
  ipmi_available: string;
  snmp_disable_until: string;
  snmp_available: string;
  maintenanceid: string;
  maintenance_status: string;
  maintenance_type: string;
  maintenance_from: string;
  ipmi_errors_from: string;
  snmp_errors_from: string;
  ipmi_error: string;
  snmp_error: string;
  jmx_disable_until: string;
  jmx_available: string;
  jmx_errors_from: string;
  jmx_error: string;
  name: string;
  flags: string;
  templateid: string;
  description: string;
  tls_connect: string;
  tls_accept: string;
  tls_issuer: string;
  tls_subject: string;
  tls_psk_identity: string;
  tls_psk: string;
  proxy_address: string;
  auto_compress: string;
  inventory_mode: string;
  custom_interfaces: string;
  host_tags: HostTag[];
  items: Item[];
  interfaces: Interface[];
  groups: Group[];
  templates: Template[];
  macros: Macro[];
  inventories: Inventory[];
  discoveries: Discovery[];
  discoveryRule: DiscoveryRule[];
}

export interface HostFormInterface {
  host: string;
  groups: string[];
  name?: string;
  [key: string]: any;
}

export interface HostDtoInterface {
  host: string;
  groups: GroupOption[];
  name?: string;
  [key: string]: any;
}

interface GroupOption {
  groupid: string;
}

interface HostTag {
  tag: string;
  value: string;
}

interface Item {
  itemid: string;
  name: string;
  key_: string;
  delay: string;
  history: string;
  trends: string;
  lastvalue: string;
  lastclock: string;
  type: string;
  status: string;
  value_type: string;
  hostid: string;
  units: string;
}

interface Interface {
  interfaceid: string;
  dns: string;
  ip: string;
  main: string;
  port: string;
  type: string;
  useip: string;
  hostid: string;
  bulk: string;
}

interface Group {
  groupid: string;
  name: string;
}

interface Template {
  templateid: string;
  host: string;
  name: string;
}

interface Macro {
  macro: string;
  value: string;
}

interface Inventory {
  inventory_mode: string;
  type: string;
  alias: string;
  asset_tag: string;
  chassis: string;
  contact: string;
  contract_number: string;
  date_hw_install: string;
  date_hw_expiry: string;
  date_hw_decomm: string;
  location: string;
  location_lat: string;
  location_lon: string;
  model: string;
  name: string;
  notes: string;
  oob_ip: string;
  serialno_a: string;
  serialno_b: string;
  software: string;
  software_app_a: string;
  software_app_b: string;
  software_app_c: string;
  vendor: string;
  url_a: string;
  url_b: string;
  url_c: string;
}

interface Discovery {
  druleid: string;
  dcheckid: string;
  type: string;
  key_: string;
  ports: string;
  delay: string;
  status: string;
  lastup: string;
  lastdown: string;
  nextcheck: string;
  hostid: string;
}

interface DiscoveryRule {
  druleid: string;
  name: string;
  proxy_hostid: string;
  iprange: string;
  delay: string;
  status: string;
  dchecks: DiscoveryCheck[];
}

interface DiscoveryCheck {
  dcheckid: string;
  druleid: string;
  type: string;
  key_: string;
  ports: string;
  status: string;
  lastup: string;
  lastdown: string;
  hostid: string;
}

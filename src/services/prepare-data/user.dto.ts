import { UserFormInterface, UserInterface } from 'interfaces/api/user.interface';
import { get } from 'lodash';

const severitysMapping = [
  { label: '0', value: 1 << 0 }, // Not classified
  { label: '1', value: 1 << 1 }, // Information
  { label: '2', value: 1 << 2 }, // Warning
  { label: '3', value: 1 << 3 }, // Average
  { label: '4', value: 1 << 4 }, // High
  { label: '5', value: 1 << 5 } // Disaster
];

function getSeveritiesFromBinary(binaryValue: number): string[] {
  return severitysMapping
    .filter((severity) => (binaryValue & severity.value) === severity.value) // Binary qiymatdagi mos severitylarni topish
    .map((severity) => String(severity.label)); // Mos severitylarni 0 dan 5 gacha bo'lgan qiymatlarda qaytarish
}

export function convertSeverityToBinary(severity: string[]): number {
  return severity.reduce((acc, curr) => acc | (1 << Number(curr)), 0);
}

export function prepareUserDto(item: UserFormInterface) {
  const username = get(item, 'username');
  const name = get(item, 'name');
  const surname = get(item, 'surname');
  const usrgrps = get(item, 'usrgrps', []);
  const passwd = get(item, 'passwd');
  const autologin = get(item, 'autologin');
  const autologout_status = get(item, 'autologout_status');
  const autologout = get(item, 'autologout');

  const refresh = get(item, 'refresh');
  const roleid = get(item, 'roleid');

  const medias = get(item, 'medias', []);

  return {
    ...(username && { username }),
    ...(name && { name }),
    ...(surname && { surname }),
    ...(usrgrps && {
      usrgrps: usrgrps.map((item: any) => {
        return {
          usrgrpid: item
        };
      })
    }),
    ...(medias && {
      medias: medias.map((item: any) => {
        return {
          mediatypeid: get(item, 'mediatypeid'),
          sendto: get(item, 'sendto'),
          period: get(item, 'period'),
          severity: convertSeverityToBinary(get(item, 'severity')),
          active: item.active === true ? 0 : 1
        };
      })
    }),
    ...(passwd && { passwd }),
    ...(typeof autologin === 'boolean' && { autologin: autologin ? 1 : 0 }),
    ...(autologout_status && {
      ...(autologout_status ? { autologout } : { autologout: '15m' })
    }),
    ...(refresh && { refresh }),
    ...(roleid && { roleid })
  };
}

export function prepareUserForEditDto(item: UserInterface) {
  const username = get(item, 'username');
  const name = get(item, 'name');
  const surname = get(item, 'surname');
  const usrgrps = get(item, 'usrgrps', []);
  const autologin = get(item, 'autologin');

  const autologout = get(item, 'autologout');

  const refresh = get(item, 'refresh');
  const roleid = get(item, 'roleid');

  const medias = get(item, 'medias', []);

  return {
    ...(username && { username }),
    ...(name && { name }),
    ...(surname && { surname }),
    ...(usrgrps && {
      usrgrps: usrgrps.map((item: any) => {
        return item.usrgrpid;
      })
    }),
    ...(medias && {
      medias: medias.map((item: any) => {
        return {
          ...item,
          severity: getSeveritiesFromBinary(get(item, 'severity')),
          active: item.active == 1 ? false : true
        };
      })
    }),
    ...(autologin && { autologin: autologin == '1' ? true : false }),
    ...(autologout && { autologout }),
    ...(autologout == '15m' ? { autologout_status: false } : { autologout_status: true }),
    ...(refresh && { refresh }),
    ...(roleid && { roleid })
  };
}

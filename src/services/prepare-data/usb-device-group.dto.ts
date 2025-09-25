import { get, isEmpty } from 'lodash';

export function prepareUsbDeviceGroupDto(item: any) {
  const name = get(item, 'name');
  const usbdevice_ids = get(item, 'usbdevice_ids');

  return {
    ...(name && { name }),
    ...(usbdevice_ids && { usbdevice_ids: usbdevice_ids })
  };
}

export function prepareUsbDeviceGroupForEditDto(item: any) {
  const name = get(item, 'group.name');

  const usbdevice_ids = get(item, 'devices', [])?.map((item) => item.id);

  return {
    ...(name && { name }),
    ...(!isEmpty(usbdevice_ids) && { usbdevice_ids })
  };
}

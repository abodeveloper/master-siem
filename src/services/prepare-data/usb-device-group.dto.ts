import { get, isEmpty } from 'lodash';

export function prepareUsbDeviceGroupDto(item: any) {
  const name = get(item, 'name');
  const usbdevice_ids = get(item, 'usbdevice_ids');
  const compdevice_ids = get(item, 'compdevice_ids');

  return {
    ...(name && { name }),
    ...(usbdevice_ids && { usbdevice_ids: usbdevice_ids }),
    ...(compdevice_ids && { compdevice_ids: compdevice_ids })
  };
}

export function prepareUsbDeviceGroupForEditDto(item: any) {
  const name = get(item, 'group.name');

  const usbdevice_ids = get(item, 'usb_devices', [])?.map((item) => item.id);
  const compdevice_ids = get(item, 'comp_devices', [])?.map((item) => item.id);

  return {
    ...(name && { name }),
    ...(!isEmpty(usbdevice_ids) && { usbdevice_ids }),
    ...(!isEmpty(compdevice_ids) && { compdevice_ids })
  };
}

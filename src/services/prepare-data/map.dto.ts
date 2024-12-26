import { MapFormInterface, MapInterface } from 'interfaces/api/map.interface';
import { get, isEmpty } from 'lodash';

export function prepareMapDto(item: MapFormInterface) {
  const userid = get(item, 'userid');
  const name = get(item, 'name');
  const backgroundid = get(item, 'backgroundid');

  const width = get(item, 'width');
  const height = get(item, 'height');

  const highlight = get(item, 'highlight') === true ? '1' : '0';
  const markelements = get(item, 'markelements') === true ? '1' : '0';

  const expandproblem = get(item, 'expandproblem');

  const label_format = get(item, 'label_format') === true ? '1' : '0';

  const label_type = get(item, 'label_type');

  const label_type_hostgroup = get(item, 'label_type_hostgroup');
  const label_type_host = get(item, 'label_type_host');
  const label_type_trigger = get(item, 'label_type_trigger');
  const label_type_map = get(item, 'label_type_map');
  const label_type_image = get(item, 'label_type_image');

  const label_string_hostgroup = get(item, 'label_string_hostgroup');
  const label_string_host = get(item, 'label_string_host');
  const label_string_trigger = get(item, 'label_string_trigger');
  const label_string_map = get(item, 'label_string_map');
  const label_string_image = get(item, 'label_string_image');

  const label_location = get(item, 'label_location');
  const show_unack = get(item, 'show_unack');

  const severity_min = get(item, 'severity_min');

  const show_suppressed = get(item, 'show_suppressed') === true ? '1' : '0';

  const urls = get(item, 'urls', []).filter(
    ({ url, name }: Record<string, string>) => url.trim() && name.trim()
  );

  const privateValue = get(item, 'private');

  const userGroups = get(item, 'userGroups', []).filter(
    ({ usrgrpid, permission }: Record<string, string>) => usrgrpid.trim() && permission.trim()
  );
  const users = get(item, 'users', []).filter(
    ({ userid, permission }: Record<string, string>) => userid.trim() && permission.trim()
  );

  return {
    ...(userid && { userid }),
    ...(backgroundid && { backgroundid }),
    ...(name && { name }),
    ...(width && { width }),
    ...(height && { height }),

    ...(highlight && { highlight }),
    ...(markelements && { markelements }),

    ...(expandproblem && { expandproblem }),

    ...(label_format && {
      label_format,
      ...(label_format == '1' && {
        ...(label_type_hostgroup && {
          label_type_hostgroup,
          ...(label_type_hostgroup == '5' && {
            ...(label_string_hostgroup && { label_string_hostgroup })
          })
        }),
        ...(label_type_host && {
          label_type_host,
          ...(label_type_host == '5' && {
            ...(label_string_host && { label_string_host })
          })
        }),
        ...(label_type_trigger && {
          label_type_trigger,
          ...(label_type_trigger == '5' && {
            ...(label_string_trigger && { label_string_trigger })
          })
        }),
        ...(label_type_map && {
          label_type_map,
          ...(label_type_map == '5' && {
            ...(label_string_map && { label_string_map })
          })
        }),
        ...(label_type_image && {
          label_type_image,
          ...(label_type_image == '5' && {
            ...(label_string_image && { label_string_image })
          })
        })
      }),
      ...(label_format == '0' && {
        ...(label_type && {
          label_type
        })
      })
    }),

    ...(label_location && { label_location }),
    ...(show_unack && { show_unack }),

    ...(severity_min && { severity_min }),

    ...(show_suppressed && { show_suppressed }),

    ...(!isEmpty(urls) && { urls }),

    ...(privateValue && { private: privateValue }),
    ...(!isEmpty(userGroups) && { userGroups }),
    ...(!isEmpty(users) && { users })
  };
}

export function prepareMapForEditDto(item: MapInterface) {
  const name = get(item, 'name');
  const backgroundid = get(item, 'backgroundid');

  const highlight = get(item, 'highlight') == '1' ? true : false;
  const markelements = get(item, 'markelements') == '1' ? true : false;

  const label_format = get(item, 'label_format') == '1' ? true : false;

  const show_suppressed = get(item, 'show_suppressed') == '1' ? true : false;

  return {
    ...item,
    ...(name && { name }),
    ...(backgroundid && { backgroundid }),

    ...{ highlight, markelements, label_format, show_suppressed }
  };
}

import { TriggerFormInterface, TriggerInterface } from 'interfaces/api/trigger.interface';
import { get, isEmpty } from 'lodash';

export function prepareTriggerDto(item: TriggerFormInterface) {
  const templateid = get(item, 'templateid');
  const description = get(item, 'description');
  const event_name = get(item, 'event_name');
  const opdata = get(item, 'opdata');
  const priority = get(item, 'priority');

  const expression = get(item, 'expression');
  const recovery_mode = get(item, 'recovery_mode');
  const recovery_expression = get(item, 'recovery_expression');
  const type = get(item, 'type');
  const correlation_mode = get(item, 'correlation_mode');
  const correlation_tag = get(item, 'correlation_tag');

  const manual_close = get(item, 'manual_close') === true ? '1' : '0';
  const url = get(item, 'url');
  const comments = get(item, 'comments');
  const status = get(item, 'status') === true ? '0' : '1';

  const tags = get(item, 'tags', []).filter(
    (tag: { tag: string; value: string }) => tag.tag !== '' && tag.value
  );

  const dependencies = get(item, 'dependencies', []).map((item: string) => {
    return {
      triggerid: item
    };
  });

  return {
    ...(templateid && { templateid }),
    ...(description && { description }),
    ...(event_name && { event_name }),
    ...(opdata && { opdata }),
    ...(priority && { priority }),
    ...(expression && { expression }),

    ...(url && { url }),
    ...(manual_close && { manual_close }),
    ...(status && { status }),
    ...(comments && { comments }),

    ...(!isEmpty(tags) && { tags }),
    ...(!isEmpty(dependencies) && { dependencies }),

    ...(recovery_mode && {
      recovery_mode,
      ...(recovery_mode === '0' && {
        ...(type && { type }),
        ...(correlation_mode && {
          correlation_mode,
          ...(correlation_mode == '1' && {
            ...(correlation_tag && { correlation_tag })
          })
        })
      }),
      ...(recovery_mode == '1' && {
        ...(recovery_expression && { recovery_expression }),
        ...(type && { type }),
        ...(correlation_mode && {
          correlation_mode,
          ...(correlation_mode == '1' && {
            ...(correlation_tag && { correlation_tag })
          })
        })
      }),
      ...(recovery_mode == '2' && {
        ...(type && { type })
      })
    })
  };
}

export function prepareTriggerForEditDto(item: TriggerInterface) {
  const type = get(item, 'type');
  const inventory_link = get(item, 'inventory_link', '0');

  const history = get(item, 'history', '90d');
  const history_type = history === '90d' ? '0' : '1';
  const trends = get(item, 'trends', '365d');
  const trends_type = trends === '365d' ? '0' : '1';

  const status = get(item, 'status') == '0' ? true : false;

  const follow_redirects = get(item, 'follow_redirects') == '1' ? true : false;
  const output_format = get(item, 'output_format') == '1' ? true : false;
  const verify_peer = get(item, 'verify_peer') == '1' ? true : false;
  const verify_host = get(item, 'verify_host') == '1' ? true : false;
  const allow_traps = get(item, 'allow_traps') == '1' ? true : false;

  const preprocessing = get(item, 'preprocessing', []).map(
    (item: { name: string; value: string }) => {
      const type = String(get(item, 'type'));
      const params = String(get(item, 'params')).split('\n');

      const on_fail = get(item, 'error_handler') != '0' ? true : false;
      const error_handler = get(item, 'error_handler', '0');
      const error_handler_params = get(item, 'error_handler_params', '');

      const param1 = params[0];
      const param2 = params[1];
      const param3 = type == '24' ? (params[2] == '1' ? true : false) : params[2];

      return {
        type,
        param1,
        param2,
        param3,
        on_fail,
        error_handler,
        error_handler_params
      };
    }
  );

  return {
    ...item,
    history,
    history_type,
    trends,
    trends_type,
    status,
    preprocessing,
    inventory_link,

    ...(type &&
      type == '19' && {
        follow_redirects,
        output_format,
        verify_peer,
        verify_host,
        allow_traps
      })
  };
}

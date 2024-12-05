import {
  EventCorrelationFormInterface,
  EventCorrelationInterface
} from 'interfaces/api/event-correlation.interface';
import { get, some } from 'lodash';

export function prepareEventCorrelationDto(item: EventCorrelationFormInterface) {
  const name = get(item, 'name');
  const description = get(item, 'description');
  const status = get(item, 'status') ? '0' : '1';

  const close_old_events = get(item, 'close_old_events');
  const close_new_events = get(item, 'close_new_events');

  const operations = [];
  if (close_old_events) {
    operations.push({ type: '1' });
  }
  if (close_new_events) {
    operations.push({ type: '2' });
  }

  const evaltype = get(item, 'evaltype', '0');
  const conditions = get(item, 'conditions');

  const mappedConditions = conditions?.map((condition: any) => {
    const type = get(condition, 'type');
    const operator = get(condition, 'operator');
    const tag = get(condition, 'tag');
    const value = get(condition, 'value');
    const oldtag = get(condition, 'oldtag');
    const newtag = get(condition, 'newtag');
    const groupid = get(condition, 'groupid');

    switch (type) {
      case '0':
      case '1':
        return {
          ...(type && { type }),
          ...(operator && { operator }),
          ...(tag && { tag })
        };
      case '2':
        return {
          ...(type && { type }),
          ...(operator && { operator }),
          ...(groupid && { groupid })
        };
      case '3':
        return {
          ...(type && { type }),
          ...(operator && { operator }),
          ...(oldtag && { oldtag }),
          ...(newtag && { newtag })
        };
      case '4':
      case '5':
        return {
          ...(type && { type }),
          ...(operator && { operator }),
          ...(tag && { tag }),
          ...(value && { value })
        };
    }
  });

  return {
    ...(name && { name }),
    ...(description && { description }),
    ...(status && { status }),
    ...(operations && { operations }),
    ...(mappedConditions && {
      filter: {
        ...(evaltype && { evaltype }),
        conditions: mappedConditions
      }
    })
  };
}

export function prepareEventCorrelationForEditDto(item: EventCorrelationInterface) {
  const name = get(item, 'name');
  const description = get(item, 'description');
  const conditions = get(item, 'filter.conditions', []);
  const status = get(item, 'status') == 0 ? true : false;
  const close_old_events = some(get(item, 'operations', []), { type: '1' });
  const close_new_events = some(get(item, 'operations', []), { type: '2' });

  return {
    ...(name && { name }),
    ...(description && { description }),
    ...(status && { status }),
    ...(close_old_events && { close_old_events }),
    ...(close_new_events && { close_new_events }),
    ...(conditions && { conditions })
  };
}

import { WidgetTypeEnum } from 'enums/widget-type.enum';
import { get, isEmpty } from 'lodash';

export function prepareWidgetDto(item: any) {
  const type = get(item, 'type');
  const name = get(item, 'name');
  const rf_rate = get(item, 'rf_rate');

  switch (type) {
    case WidgetTypeEnum.actionlog: {
      const show_lines = get(item, 'show_lines');
      const sort_triggers = get(item, 'sort_triggers');

      return {
        name: name,
        ...(type && { type }),
        fields: [
          {
            type: '0',
            name: 'rf_rate',
            value: rf_rate
          },
          show_lines && {
            type: '0',
            name: 'show_lines',
            value: show_lines
          },
          sort_triggers && {
            type: '0',
            name: 'sort_triggers',
            value: sort_triggers
          }
        ].filter(Boolean)
      };
    }

    case WidgetTypeEnum.problemsbysv: {
      const groupids = get(item, 'groupids', []).map((item: string | number) => ({
        type: '2',
        name: 'groupids',
        value: item
      }));

      const exclude_groupids = get(item, 'exclude_groupids', []).map((item: string | number) => ({
        type: '2',
        name: 'exclude_groupids',
        value: item
      }));

      const hostids = get(item, 'hostids', []).map((item: string | number) => ({
        type: '3',
        name: 'hostids',
        value: item
      }));

      const severities = get(item, 'severities', []).map((item: string | number) => ({
        type: '0',
        name: 'severities',
        value: item
      }));

      const problem = get(item, 'problem');
      const show_type = get(item, 'show_type');

      return {
        name: name,
        ...(type && { type }),
        fields: [
          {
            type: '0',
            name: 'rf_rate',
            value: rf_rate
          },
          problem && {
            type: '1',
            name: 'problem',
            value: problem
          },
          show_type && {
            type: '0',
            name: 'show_type',
            value: show_type
          },
          ...groupids,
          ...exclude_groupids,
          ...hostids,
          ...severities
        ].filter(Boolean)
      };
    }

    case WidgetTypeEnum.clock: {
      const time_type = get(item, 'time_type');
      const itemid = get(item, 'itemid');

      return {
        name: name,
        ...(type && { type }),
        fields: [
          {
            type: '0',
            name: 'rf_rate',
            value: rf_rate
          },
          {
            type: '0',
            name: 'time_type',
            value: time_type
          },
          time_type === 2 &&
            itemid && {
              type: '4',
              name: 'itemid',
              value: itemid
            }
        ].filter(Boolean)
      };
    }

    case WidgetTypeEnum.hostavail: {
      const groupids = get(item, 'groupids', []).map((item: string | number) => ({
        type: '2',
        name: 'groupids',
        value: item
      }));

      const interface_type = get(item, 'interface_type', []).map((item: string | number) => ({
        type: '0',
        name: 'interface_type',
        value: item
      }));

      const layout = get(item, 'layout');
      const maintenance = get(item, 'maintenance');

      return {
        name: name,
        ...(type && { type }),
        fields: [
          {
            type: '0',
            name: 'rf_rate',
            value: rf_rate
          },
          layout && {
            type: '0',
            name: 'layout',
            value: layout
          },
          maintenance && {
            type: '0',
            name: 'maintenance',
            value: maintenance === true ? '1' : '0'
          },
          ...groupids,
          ...interface_type
        ].filter(Boolean)
      };
    }

    case WidgetTypeEnum.problems: {
      const groupids = get(item, 'groupids', []).map((item: string | number) => ({
        type: '2',
        name: 'groupids',
        value: item
      }));

      const exclude_groupids = get(item, 'exclude_groupids', []).map((item: string | number) => ({
        type: '2',
        name: 'exclude_groupids',
        value: item
      }));

      const hostids = get(item, 'hostids', []).map((item: string | number) => ({
        type: '3',
        name: 'hostids',
        value: item
      }));

      const severities = get(item, 'severities', []).map((item: string | number) => ({
        type: '0',
        name: 'severities',
        value: item
      }));

      const problem = get(item, 'problem');

      return {
        name: name,
        ...(type && { type }),
        fields: [
          {
            type: '0',
            name: 'rf_rate',
            value: rf_rate
          },
          problem && {
            type: '1',
            name: 'problem',
            value: problem
          },
          ...groupids,
          ...exclude_groupids,
          ...hostids,
          ...severities
        ].filter(Boolean)
      };
    }

    case WidgetTypeEnum.problemhosts: {
      const groupids = get(item, 'groupids', []).map((item: string | number) => ({
        type: '2',
        name: 'groupids',
        value: item
      }));

      const exclude_groupids = get(item, 'exclude_groupids', []).map((item: string | number) => ({
        type: '2',
        name: 'exclude_groupids',
        value: item
      }));

      const hostids = get(item, 'hostids', []).map((item: string | number) => ({
        type: '3',
        name: 'hostids',
        value: item
      }));

      const severities = get(item, 'severities', []).map((item: string | number) => ({
        type: '0',
        name: 'severities',
        value: item
      }));

      const problem = get(item, 'problem');
      const show_suppressed = get(item, 'show_suppressed');
      const hide_empty_groups = get(item, 'hide_empty_groups');

      return {
        name: name,
        ...(type && { type }),
        fields: [
          {
            type: '0',
            name: 'rf_rate',
            value: rf_rate
          },
          problem && {
            type: '1',
            name: 'problem',
            value: problem
          },
          show_suppressed && {
            type: '0',
            name: 'show_suppressed',
            value: show_suppressed === true ? '1' : '0'
          },
          hide_empty_groups && {
            type: '0',
            name: 'hide_empty_groups',
            value: hide_empty_groups === true ? '1' : '0'
          },
          ...groupids,
          ...exclude_groupids,
          ...hostids,
          ...severities
        ].filter(Boolean)
      };
    }

    case WidgetTypeEnum.web: {
      const groupids = get(item, 'groupids', []).map((item: string | number) => ({
        type: '2',
        name: 'groupids',
        value: item
      }));

      const exclude_groupids = get(item, 'exclude_groupids', []).map((item: string | number) => ({
        type: '2',
        name: 'exclude_groupids',
        value: item
      }));

      const hostids = get(item, 'hostids', []).map((item: string | number) => ({
        type: '3',
        name: 'hostids',
        value: item
      }));

      const maintenance = get(item, 'maintenance');

      return {
        name: name,
        ...(type && { type }),
        fields: [
          {
            type: '0',
            name: 'rf_rate',
            value: rf_rate
          },
          maintenance && {
            type: '0',
            name: 'maintenance',
            value: maintenance === true ? '1' : '0'
          },
          ...groupids,
          ...exclude_groupids,
          ...hostids
        ].filter(Boolean)
      };
    }

    case WidgetTypeEnum.item: {
      const itemid = get(item, 'itemid');

      const show = get(item, 'show', []).map((item: string | number) => ({
        type: '0',
        name: 'show',
        value: item
      }));

      return {
        name: name,
        ...(type && { type }),
        fields: [
          {
            type: '0',
            name: 'rf_rate',
            value: rf_rate
          },
          ...show,
          itemid && {
            type: '4',
            name: 'itemid',
            value: itemid
          }
        ].filter(Boolean)
      };
    }

    case WidgetTypeEnum.plaintext: {
      const itemids = get(item, 'itemids', []).map((item: string | number) => ({
        type: '4',
        name: 'itemids',
        value: item
      }));

      const show_lines = get(item, 'show_lines');
      const style = get(item, 'style');

      return {
        name: name,
        ...(type && { type }),
        fields: [
          {
            type: '0',
            name: 'rf_rate',
            value: rf_rate
          },
          show_lines && {
            type: '0',
            name: 'show_lines',
            value: show_lines
          },
          style && {
            type: '0',
            name: 'style',
            value: style
          },
          ...itemids
        ].filter(Boolean)
      };
    }

    case WidgetTypeEnum.graph: {
      const source_type = get(item, 'source_type');
      const itemid = get(item, 'itemid');
      const graphid = get(item, 'graphid');

      return {
        name: name,
        ...(type && { type }),
        fields: [
          {
            type: '0',
            name: 'rf_rate',
            value: rf_rate
          },
          {
            type: '0',
            name: 'source_type',
            value: source_type
          },
          source_type == 1
            ? itemid && {
                type: '4',
                name: 'itemid',
                value: itemid
              }
            : graphid && {
                type: '6',
                name: 'graphid',
                value: graphid
              }
        ].filter(Boolean)
      };
    }

    case WidgetTypeEnum.map: {
      const sysmapid = get(item, 'sysmapid');

      return {
        name: name,
        ...(type && { type }),
        fields: [
          {
            type: '0',
            name: 'rf_rate',
            value: rf_rate
          },
          sysmapid && {
            type: '8',
            name: 'sysmapid',
            value: sysmapid
          }
        ].filter(Boolean)
      };
    }

    case WidgetTypeEnum.url: {
      const url = get(item, 'url');

      return {
        name: name,
        ...(type && { type }),
        fields: [
          {
            type: '0',
            name: 'rf_rate',
            value: rf_rate
          },
          {
            type: '1',
            name: 'url',
            value: url
          }
        ].filter(Boolean)
      };
    }

    default:
      return {
        name: name,
        ...(type && { type }),
        fields: [
          {
            type: '0',
            name: 'rf_rate',
            value: rf_rate
          }
        ]
      };
  }
}

export function prepareWidgetForEditDto(item: any) {
  const type = get(item, 'type');
  const name = get(item, 'name');

  const fields = get(item, 'fields', []);

  const rf_rate = fields.find((item: any) => item.name === 'rf_rate')?.value;

  switch (type) {
    case WidgetTypeEnum.actionlog: {
      const sort_triggers = fields.find((item: any) => item.name === 'sort_triggers')?.value;
      const show_lines = fields.find((item: any) => item.name === 'show_lines')?.value;

      return {
        ...(name && { name }),
        ...(type && { type }),
        ...(rf_rate && { rf_rate }),
        ...(sort_triggers && { sort_triggers }),
        ...(show_lines && { show_lines })
      };
    }

    case WidgetTypeEnum.problemsbysv: {
      const groupids = fields
        .filter((item: any) => item.name === 'groupids')
        .map((item: any) => item.value);

      const exclude_groupids = fields
        .filter((item: any) => item.name === 'exclude_groupids')
        .map((item: any) => item.value);

      const hostids = fields
        .filter((item: any) => item.name === 'hostids')
        .map((item: any) => item.value);

      const severities = fields
        .filter((item: any) => item.name === 'severities')
        .map((item: any) => item.value);

      const problem = fields.find((item: any) => item.name === 'problem')?.value;
      const show_type = fields.find((item: any) => item.name === 'show_type')?.value;

      return {
        ...(name && { name }),
        ...(type && { type }),
        ...(rf_rate && { rf_rate }),
        ...(problem && { problem }),
        ...(show_type && { show_type }),
        ...(!isEmpty(groupids) && { groupids }),
        ...(!isEmpty(exclude_groupids) && { exclude_groupids }),
        ...(!isEmpty(hostids) && { hostids }),
        ...(!isEmpty(severities) && { severities })
      };
    }

    case WidgetTypeEnum.clock: {
      const time_type = fields.find((item: any) => item.name === 'time_type')?.value;
      const itemid = fields.find((item: any) => item.name === 'itemid')?.value;

      return {
        ...(name && { name }),
        ...(type && { type }),
        ...(rf_rate && { rf_rate }),
        ...(time_type && { time_type }),
        ...(itemid && { itemid })
      };
    }

    case WidgetTypeEnum.hostavail: {
      const groupids = fields
        .filter((item: any) => item.name === 'groupids')
        .map((item: any) => item.value);

      const interface_type = fields
        .filter((item: any) => item.name === 'interface_type')
        .map((item: any) => item.value);

      const layout = fields.find((item: any) => item.name === 'layout')?.value;
      const maintenance = fields.find((item: any) => item.name === 'maintenance')?.value;

      return {
        ...(name && { name }),
        ...(type && { type }),
        ...(rf_rate && { rf_rate }),
        ...(layout && { layout }),
        ...(interface_type && { interface_type }),
        ...(maintenance && { maintenance: maintenance == 1 ? true : false }),
        ...(!isEmpty(groupids) && { groupids })
      };
    }

    case WidgetTypeEnum.problems: {
      const groupids = fields
        .filter((item: any) => item.name === 'groupids')
        .map((item: any) => item.value);

      const exclude_groupids = fields
        .filter((item: any) => item.name === 'exclude_groupids')
        .map((item: any) => item.value);

      const hostids = fields
        .filter((item: any) => item.name === 'hostids')
        .map((item: any) => item.value);

      const severities = fields
        .filter((item: any) => item.name === 'severities')
        .map((item: any) => item.value);

      const problem = fields.find((item: any) => item.name === 'problem')?.value;

      return {
        ...(name && { name }),
        ...(type && { type }),
        ...(rf_rate && { rf_rate }),
        ...(problem && { problem }),
        ...(!isEmpty(groupids) && { groupids }),
        ...(!isEmpty(exclude_groupids) && { exclude_groupids }),
        ...(!isEmpty(hostids) && { hostids }),
        ...(!isEmpty(severities) && { severities })
      };
    }

    case WidgetTypeEnum.problemhosts: {
      const groupids = fields
        .filter((item: any) => item.name === 'groupids')
        .map((item: any) => item.value);

      const exclude_groupids = fields
        .filter((item: any) => item.name === 'exclude_groupids')
        .map((item: any) => item.value);

      const hostids = fields
        .filter((item: any) => item.name === 'hostids')
        .map((item: any) => item.value);

      const severities = fields
        .filter((item: any) => item.name === 'severities')
        .map((item: any) => item.value);

      const problem = fields.find((item: any) => item.name === 'problem')?.value;
      const show_suppressed = fields.find((item: any) => item.name === 'show_suppressed')?.value;
      const hide_empty_groups = fields.find(
        (item: any) => item.name === 'hide_empty_groups'
      )?.value;

      return {
        ...(name && { name }),
        ...(type && { type }),
        ...(rf_rate && { rf_rate }),
        ...(problem && { problem }),
        ...(!isEmpty(groupids) && { groupids }),
        ...(!isEmpty(exclude_groupids) && { exclude_groupids }),
        ...(!isEmpty(hostids) && { hostids }),
        ...(!isEmpty(severities) && { severities }),
        ...(show_suppressed && { show_suppressed: show_suppressed == 1 ? true : false }),
        ...(hide_empty_groups && { hide_empty_groups: hide_empty_groups == 1 ? true : false })
      };
    }

    case WidgetTypeEnum.web: {
      const groupids = fields
        .filter((item: any) => item.name === 'groupids')
        .map((item: any) => item.value);

      const exclude_groupids = fields
        .filter((item: any) => item.name === 'exclude_groupids')
        .map((item: any) => item.value);

      const hostids = fields
        .filter((item: any) => item.name === 'hostids')
        .map((item: any) => item.value);

      const maintenance = fields.find((item: any) => item.name === 'maintenance')?.value;

      return {
        ...(name && { name }),
        ...(type && { type }),
        ...(rf_rate && { rf_rate }),
        ...(!isEmpty(groupids) && { groupids }),
        ...(!isEmpty(exclude_groupids) && { exclude_groupids }),
        ...(!isEmpty(hostids) && { hostids }),
        ...(maintenance && { maintenance: maintenance == 1 ? true : false })
      };
    }

    case WidgetTypeEnum.item: {
      const itemid = fields.find((item: any) => item.name === 'itemid')?.value;

      const show = fields
        .filter((item: any) => item.name === 'show')
        .map((item: any) => item.value);

      return {
        ...(name && { name }),
        ...(type && { type }),
        ...(rf_rate && { rf_rate }),
        ...(itemid && { itemid }),
        ...(!isEmpty(show) && { show })
      };
    }

    case WidgetTypeEnum.plaintext: {
      const itemids = fields
        .filter((item: any) => item.name === 'itemids')
        .map((item: any) => item.value);

      const show_lines = fields.find((item: any) => item.name === 'show_lines')?.value;
      const style = fields.find((item: any) => item.name === 'style')?.value;

      return {
        ...(name && { name }),
        ...(type && { type }),
        ...(rf_rate && { rf_rate }),
        ...(show_lines && { show_lines }),
        ...(style && { style }),
        ...(!isEmpty(itemids) && { itemids })
      };
    }

    case WidgetTypeEnum.graph: {
      const source_type = fields.find((item: any) => item.name === 'source_type')?.value;
      const itemid = fields.find((item: any) => item.name === 'itemid')?.value;
      const graphid = fields.find((item: any) => item.name === 'graphid')?.value;

      return {
        ...(name && { name }),
        ...(type && { type }),
        ...(rf_rate && { rf_rate }),
        ...(source_type && { source_type }),
        ...(graphid && { graphid }),
        ...(itemid && { itemid })
      };
    }

    case WidgetTypeEnum.map: {
      const sysmapid = fields.find((item: any) => item.name === 'sysmapid')?.value;

      return {
        ...(name && { name }),
        ...(type && { type }),
        ...(rf_rate && { rf_rate }),
        ...(sysmapid && { sysmapid })
      };
    }

    case WidgetTypeEnum.url: {
      const url = fields.find((item: any) => item.name === 'url')?.value;

      return {
        ...(name && { name }),
        ...(type && { type }),
        ...(rf_rate && { rf_rate }),
        ...(url && { url })
      };
    }

    default:
      return {
        ...(name && { name }),
        ...(type && { type }),
        ...(rf_rate && { rf_rate })
      };
  }
}

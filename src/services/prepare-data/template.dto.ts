import { TemplateFormInterface, TemplateInterface } from 'interfaces/api/template.interface';
import { get } from 'lodash';

export function prepareTemplateDto(item: TemplateFormInterface) {
  return {
    ...item,
    host: get(item, 'host', ''),
    name: get(item, 'host', ''),
    groups: get(item, 'groups', []).map((item: string) => ({ groupid: item })),
    templates: get(item, 'templates', []).map((item: string) => ({ templateid: item })),
    description: get(item, 'description', '')
  };
}

export function prepareTemplateForEditDto(item: TemplateInterface) {
  return {
    // Template form
    host: get(item, 'host', ''),
    name: get(item, 'name', ''),
    groups: get(item, 'groups', []).map((item) => item.groupid),
    templates: get(item, 'parentTemplates', []).map((item) => item.templateid),
    description: get(item, 'description', ''),

    // Tags form
    tags: get(item, 'tags', '')

    // Macros form
    // macros: get(item, 'macros', '')
  };
}

import { TemplateFormInterface, TemplateInterface } from 'interfaces/api/template.interface';
import { get, isEmpty } from 'lodash';

export function prepareTemplateDto(item: TemplateFormInterface) {
  const macros = get(item, 'macros', []).map((item) => ({
    macro: item.macro,
    value: item.macro,
    description: item.description,
    type: item.type
  }));

  const filterMacros =
    macros.filter(
      (macro: { macro: string; value: string }) => macro.macro !== '' || macro.value !== ''
    ).length > 0 // tag yoki value bo'sh bo'lmasligi kerak // faqat bo'sh emas elementlar qolsa
      ? macros.filter(
          (macro: { macro: string; value: string }) => macro.macro !== '' || macro.value !== ''
        ) // filtrlash
      : null;

  return {
    ...item,
    ...(!isEmpty(filterMacros) && {
      macros: filterMacros
    }),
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

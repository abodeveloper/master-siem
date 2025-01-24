import { TemplateFormInterface, TemplateInterface } from 'interfaces/api/template.interface';
import { get, isEmpty } from 'lodash';

export function prepareTemplateDto(item: TemplateFormInterface) {
  const host = get(item, 'host');
  const groups = get(item, 'groups');
  const templates = get(item, 'templates');

  const mappedGroups = groups?.map((item: string) => ({ groupid: item }));
  const mappedTemplates = templates?.map((item: string) => ({ templateid: item }));

  const description = get(item, 'description');

  const tags = get(item, 'tags');
  const macros = get(item, 'macros', [])?.map((item) => ({
    macro: item.macro,
    value: item.macro,
    description: item.description,
    type: item.type
  }));

  const filterTags =
    tags?.filter((tag: { tag: string; value: string }) => tag.tag !== '' || tag.value !== '')
      .length > 0 // tag yoki value bo'sh bo'lmasligi kerak // faqat bo'sh emas elementlar qolsa
      ? macros.filter((tag: { tag: string; value: string }) => tag.tag !== '' || tag.value !== '') // filtrlash
      : null;

  const filterMacros =
    macros.filter(
      (macro: { macro: string; value: string }) => macro.macro !== '' || macro.value !== ''
    ).length > 0 // macro yoki value bo'sh bo'lmasligi kerak // faqat bo'sh emas elementlar qolsa
      ? macros.filter(
          (macro: { macro: string; value: string }) => macro.macro !== '' || macro.value !== ''
        ) // filtrlash
      : null;

  return {
    ...(host && { host: host, name: host }),
    ...(!isEmpty(groups) && { groups: mappedGroups }),
    ...(!isEmpty(templates) && { templates: mappedTemplates }),
    ...(description && { description }),

    ...(!isEmpty(filterTags) && { tags: filterTags }),
    ...(!isEmpty(filterMacros) && { macros: filterMacros })
  };
}

export function prepareTemplateForEditDto(item: TemplateInterface) {
  const host = get(item, 'host');
  const description = get(item, 'description');
  const groups = get(item, 'groups', [])?.map((item) => item.groupid);
  const parentTemplates = get(item, 'parentTemplates', [])?.map((item) => item.templateid);

  const tags = get(item, 'tags');
  const macros = get(item, 'macros');

  return {
    ...(host && { host }),
    ...(description && { description }),
    ...(!isEmpty(groups) && { groups }),
    ...(!isEmpty(parentTemplates) && { templates: parentTemplates }),

    ...(!isEmpty(tags) && { tags }),
    ...(!isEmpty(macros) && { macros }),
    show_inherited_macros: '0'
  };
}

import dayjs from 'dayjs';
import { get, set } from 'lodash';
import { FieldErrors } from 'react-hook-form';
import toast from 'services/notification/toast';

import { rangePresets } from 'components/form-elements/custom-date-range-picker/CustomDateRangePicker';
import { NavigateFunction } from 'react-router-dom';

export const syncFiltersToSearchParams = (
  storedFilters: Record<string, any>,
  searchParams: URLSearchParams,
  navigate: NavigateFunction
) => {
  if (storedFilters) {
    // if (storedFilters.time_interval) {
    //   const preset = rangePresets.find((preset) => preset.key === storedFilters.time_interval);

    //   if (preset) {
    //     // Agar time_interval preset bo'lsa, time_from va time_till ni hisoblash
    //     storedFilters.time_from = String(preset.value[0].unix());
    //     storedFilters.time_till = String(preset.value[1].unix());
    //   } else {
    //     // Agar time_interval custom bo'lsa, time_from va time_till ni o'zgartirmaslik
    //     storedFilters.time_from = storedFilters.time_from;
    //     storedFilters.time_till = storedFilters.time_till;
    //   }
    // }

    Object.entries(storedFilters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        searchParams.set(key, Array.isArray(value) ? JSON.stringify(value) : String(value));
      }
    });

    // Tarixga yangi yozuv qo'shmaslik uchun `replace: true` opsiyasidan foydalanamiz
    navigate(`?${searchParams.toString()}`, { replace: true });
  }
};

export const syncSearchParamsToFilters = (
  search: string,
  setPageFilters: (key: string, filters: Record<string, any>) => void,
  pageKey: string,
  storedFilters: Record<string, any>,
  filterFields: Record<string, any> // Filtrlar uchun yuboriladigan object
) => {
  const queryParams = new URLSearchParams(search);
  const allParams: Record<string, string | string[]> = {};

  // FILTER_FIELDS ni tayyorlash
  const FILTER_FIELDS = [...Object.keys(filterFields)];

  // FILTER_FIELDS ichidagi kalitlarni tekshirish
  FILTER_FIELDS.forEach((key) => {
    if (queryParams.has(key)) {
      const value = queryParams.get(key);

      if (value === null) {
        // Agar `value` null bo'lsa
        allParams[key] = null;
      } else {
        try {
          // JSON formatdagi stringlarni parse qilish
          const parsedValue =
            value.startsWith('[') && value.endsWith(']') ? JSON.parse(value) : value;

          // Bo'sh massiv bo'lmagan qiymatni qo'shish
          if (!(Array.isArray(parsedValue) && parsedValue.length === 0)) {
            allParams[key] = parsedValue;
          }
        } catch {
          allParams[key] = value;
        }
      }
    }
    // Agar `queryParams`da yo'q bo'lsa va `filterFields`da mavjud bo'lsa
    else if (
      key in filterFields &&
      filterFields[key] !== undefined &&
      (!storedFilters || Object.keys(storedFilters || {}).length === 0)
    ) {
      const defaultValue = filterFields[key];
      if (!(Array.isArray(defaultValue) && defaultValue.length === 0)) {
        allParams[key] = defaultValue;
      }
    }
  });

  if (FILTER_FIELDS.includes('time_interval') && queryParams.has('time_interval')) {
    const preset = rangePresets.find((preset) => preset.key === queryParams.get('time_interval'));

    if (preset) {
      // Agar preset topilsa, time_from va time_till ni hisoblash
      allParams['time_from'] = String(preset.value[0].unix());
      allParams['time_till'] = String(preset.value[1].unix());
    } else {
      // Agar preset topilmasa, time_till va time_from ni queryParams dan olish
      allParams['time_till'] = String(queryParams.get('time_till'));
      allParams['time_from'] = String(queryParams.get('time_from'));
    }
  }

  // Agar `allParams` bo'sh bo'lmasa, `setPageFilters`ni chaqirish
  if (Object.keys(allParams).length > 0) {
    setPageFilters(pageKey, allParams);
  }
};

export function scrollToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
}

export function handleSuccessNotification(successMessage = 'Muvaffaqiyatli bajarildi !') {
  toast.setDuration(4).setMessage(successMessage).setDesc('').success();
}

export const paramsStrToObj = (paramsStr: string = '') => {
  const params = {};
  paramsStr = paramsStr.slice(1);
  const paramsArr = paramsStr.split('&');
  paramsArr.forEach((item) => {
    const [key, value] = item.split('=');
    if (get(params, key)) {
      let values: any[] = [];
      if (get(params, key) instanceof Array) {
        values.concat(get(params, key));
      } else {
        values = [get(params, key)];
      }
      values.push(value);
      set(params, key, values);
    } else {
      set(params, key, value);
    }
  });
  return params;
};

export function getSortOrderLabel(order: string): string {
  if (order.toUpperCase() === 'ASC') {
    return 'ascend';
  } else if (order.toUpperCase() === 'DESC') {
    return 'descend';
  }
  return '';
}

export function findSortOrderIndex(key: string, filters: any): any {
  if (Array.isArray(filters?.sortfield)) {
    const index = filters?.sortfield?.findIndex((field: any) => field === key);
    if (index !== -1) {
      return getSortOrderLabel(filters?.sortorder[index]);
    }
  } else {
    return undefined;
  }
}

interface ValidationStatus {
  validateStatus: 'error' | undefined;
  help: string | undefined;
}

export function getValidationStatus(
  errors: FieldErrors<any> | undefined,
  fieldName: string
): ValidationStatus {
  const defaultValidationStatus: ValidationStatus = {
    validateStatus: undefined,
    help: ''
  };

  const fieldError = get(errors, fieldName); // 'object.key' uchun to‘g‘ri ishlaydi

  if (fieldError) {
    return {
      validateStatus: 'error',
      //@ts-ignore
      help: fieldError.message || ''
    };
  }

  return defaultValidationStatus;
}

export function getValidationStatusForArray(
  errors: FieldErrors<any> | undefined,
  arrayName: string,
  index: number,
  fieldName: string
): ValidationStatus {
  //@ts-ignore
  const hasError = errors?.[arrayName]?.[index]?.[fieldName];
  return {
    validateStatus: hasError ? 'error' : undefined,
    help: hasError?.message || ''
  };
}

export function getUnixTimeFromInterval(interval: string): number {
  const unit = interval.slice(-1);
  const amount = parseInt(interval.slice(0, -1), 10);

  let timestamp = dayjs();

  switch (unit) {
    case 's':
      timestamp = timestamp.subtract(amount, 'second');
      break;
    case 'm':
      timestamp = timestamp.subtract(amount, 'minute');
      break;
    case 'h':
      timestamp = timestamp.subtract(amount, 'hour');
      break;
    case 'd':
      timestamp = timestamp.subtract(amount, 'day');
      break;
    case 'w':
      timestamp = timestamp.subtract(amount, 'week');
      break;
    case 'M':
      timestamp = timestamp.subtract(amount, 'month');
      break;
    case 'y':
      timestamp = timestamp.subtract(amount, 'year');
      break;
    default:
      throw new Error('Noto‘g‘ri format');
  }

  return timestamp.unix();
}

export const getLabelFromValue = (
  options: { label: string; value: string }[] | undefined,
  value: string | string[]
): string => {
  if (Array.isArray(value)) {
    return value
      .map((v) =>
        get(
          options?.find((i) => i.value === v),
          'label',
          ''
        )
      )
      .filter(Boolean)
      .join(', ');
  }
  return get(
    options?.find((i) => i.value === value),
    'label',
    ''
  );
};


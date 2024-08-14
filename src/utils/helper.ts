import dayjs from 'dayjs';
import { get, set } from 'lodash';
import { FieldErrors } from 'react-hook-form';
import toast from 'services/notification/toast';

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

  if (errors && errors[fieldName]) {
    return {
      validateStatus: 'error',
      //@ts-ignore
      help: errors[fieldName]?.message || ''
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
  const unit = interval.slice(-1); // Oxirgi harfni olamiz (masalan, 'd', 'h', 'y')
  const value = parseInt(interval.slice(0, -1), 10); // Son qismini olamiz (masalan, 1, 5, 12)

  switch (unit) {
    case 's':
      return dayjs().subtract(value, 'second').unix(); // Sekundlarga ayiradi
    case 'm':
      return dayjs().subtract(value, 'minute').unix(); // Daqiqalarga ayiradi
    case 'h':
      return dayjs().subtract(value, 'hour').unix(); // Soatlarga ayiradi
    case 'd':
      return dayjs().subtract(value, 'day').unix(); // Kunlarga ayiradi
    case 'w':
      return dayjs().subtract(value, 'week').unix(); // Haftalarga ayiradi
    case 'M':
      return dayjs().subtract(value, 'month').unix(); // Oylarga ayiradi
    case 'y':
      return dayjs().subtract(value, 'year').unix(); // Yillarga ayiradi
    default:
      throw new Error('Noto‘g‘ri interval formati');
  }
}

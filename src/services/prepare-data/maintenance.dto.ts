import dayjs from 'dayjs';
import {
  MaintenanceFormInterface,
  MaintenanceInterface
} from 'interfaces/api/maintenance.interface';
import { get, isEmpty } from 'lodash';

export function prepareMaintenanceDto(item: MaintenanceFormInterface) {
  const name = get(item, 'name');
  const maintenance_type = get(item, 'maintenance_type');
  const description = get(item, 'description');
  const active_since = get(item, 'active_since');
  const active_till = get(item, 'active_till');

  const hosts = get(item, 'hosts', []).map((item: string) => ({ hostid: item }));
  const groups = get(item, 'groups', []).map((item: string) => ({ groupid: item }));

  const tags_evaltype = get(item, 'tags_evaltype', '0');
  const tags = get(item, 'tags', []);

  const timeperiods = get(item, 'timeperiods');

  const mappedTimeperiods = timeperiods?.map((condition: any) => {
    const timeperiod_type = get(condition, 'timeperiod_type');

    const days = get(condition, 'days');
    const hours = get(condition, 'hours');
    const minutes = get(condition, 'minutes');

    const period = 24 * 60 * 60 * days + 60 * 60 * hours + 60 * minutes;

    const start_date = get(condition, 'start_date');

    const every = get(condition, 'every');
    const startTimeString = get(condition, 'start_time');

    // Tekshiruv: Agar startTimeString string bo'lsa, split qilish
    const start_time =
      typeof startTimeString === 'string' && startTimeString.includes(':')
        ? startTimeString.split(':').reduce((total: number, time: string, index: number) => {
            return total + Number(time) * (index === 0 ? 3600 : 60);
          }, 0)
        : undefined; // Agar start_time noto'g'ri bo'lsa, undefined yuboriladi

    const dayofweek = get(condition, 'dayofweek')?.reduce(
      (total: number, day: number) => total + Number(day),
      0
    );

    const month = get(condition, 'month')?.reduce(
      (total: number, day: number) => total + Number(day),
      0
    );

    const date_type = get(condition, 'date_type');
    const day = get(condition, 'day');

    switch (timeperiod_type) {
      case '0':
        return {
          ...(timeperiod_type && { timeperiod_type }),
          ...(start_date && { start_date: dayjs(start_date).unix() }),
          ...(period && { period })
        };
      case '2':
        return {
          ...(timeperiod_type && { timeperiod_type }),
          ...(every && { every }),
          ...(start_time && { start_time }),
          ...(period && { period })
        };
      case '3':
        return {
          ...(timeperiod_type && { timeperiod_type }),
          ...(every && { every }),
          ...(dayofweek && { dayofweek }),
          ...(start_time && { start_time }),
          ...(period && { period })
        };
      case '4':
        return {
          ...(timeperiod_type && { timeperiod_type }),
          ...(month && { month }),
          ...(date_type && date_type == '2'
            ? {
                ...(dayofweek && { dayofweek }),
                ...(every && { every })
              }
            : {
                ...(day && { day }),
                ...(start_time && { start_time })
              }),
          ...(period && { period })
        };
    }
  });

  return {
    ...(name && { name }),
    ...(maintenance_type && { maintenance_type }),
    ...(description && { description }),
    ...(mappedTimeperiods && { timeperiods: mappedTimeperiods }),
    ...(active_since && { active_since: dayjs(active_since).unix() }),
    ...(active_till && { active_till: dayjs(active_till).unix() }),
    ...(!isEmpty(hosts) && { hosts }),
    ...(!isEmpty(groups) && { groups }),
    ...(maintenance_type &&
      maintenance_type == '0' && {
        ...(tags_evaltype && { tags_evaltype }),
        ...(!isEmpty(tags) && { tags })
      })
  };
}

function secondsToHHMM(seconds: number): string {
  const hours = Math.floor(seconds / 3600); // Soatlarni hisoblash
  const minutes = Math.floor((seconds % 3600) / 60); // Qolgan sekundlarni daqiqalarga o‘tkazish

  // `hours` va `minutes` qiymatlarini 2 xonali ko‘rinishga keltirish
  const formattedHours = String(hours).padStart(2, '0');
  const formattedMinutes = String(minutes).padStart(2, '0');

  return `${formattedHours}:${formattedMinutes}`;
}

function parseDayOfWeek(dayOfWeekSum: number): string[] {
  const daysMapping = [
    { label: 'Monday', value: '1' },
    { label: 'Tuesday', value: '2' },
    { label: 'Wednesday', value: '4' },
    { label: 'Thursday', value: '8' },
    { label: 'Friday', value: '16' },
    { label: 'Saturday', value: '32' },
    { label: 'Sunday', value: '64' }
  ];

  return daysMapping
    .filter((day) => (dayOfWeekSum & Number(day.value)) !== 0) // Tanlangan kunlarni topish
    .map((day) => day.value); // Faqat labelni qaytarish
}

function parseNameOfMonth(dayOfWeekSum: number): string[] {
  const daysMapping = [
    {
      label: 'January',
      value: '1'
    },
    {
      label: 'February',
      value: '2'
    },
    {
      label: 'March',
      value: '4'
    },
    {
      label: 'April',
      value: '8'
    },
    {
      label: 'May',
      value: '16'
    },
    {
      label: 'June',
      value: '32'
    },
    {
      label: 'July',
      value: '64'
    },
    {
      label: 'August',
      value: '128'
    },
    {
      label: 'September',
      value: '256'
    },
    {
      label: 'October',
      value: '512'
    },
    {
      label: 'November',
      value: '1024'
    },
    {
      label: 'December',
      value: '2048'
    }
  ];

  return daysMapping
    .filter((day) => (dayOfWeekSum & Number(day.value)) !== 0) // Tanlangan kunlarni topish
    .map((day) => day.value); // Faqat labelni qaytarish
}

export function prepareMaintenanceForEditDto(item: MaintenanceInterface) {
  const name = get(item, 'name');
  const maintenance_type = get(item, 'maintenance_type');
  const description = get(item, 'description');
  const active_since = Number(get(item, 'active_since'));
  const active_till = Number(get(item, 'active_till'));

  const hosts = get(item, 'hosts', []).map((item: string) => get(item, 'hostid'));
  const groups = get(item, 'groups', []).map((item: string) => get(item, 'groupid'));

  const tags_evaltype = get(item, 'tags_evaltype', '0');
  const tags = get(item, 'tags', []);

  const timeperiods = get(item, 'timeperiods');

  const mappedTimeperiods = timeperiods?.map((condition: any) => {
    const timeperiod_type = get(condition, 'timeperiod_type');

    const period = get(condition, 'period');
    const days = Math.floor(period / (24 * 60 * 60));
    const remainingAfterDays = period % (24 * 60 * 60);
    const hours = Math.floor(remainingAfterDays / (60 * 60));
    const remainingAfterHours = remainingAfterDays % (60 * 60);
    const minutes = Math.floor(remainingAfterHours / 60);

    const start_date = get(condition, 'start_date');

    const every = get(condition, 'every');
    const startTimeString = get(condition, 'start_time');

    const start_time = dayjs(secondsToHHMM(startTimeString), 'HH:mm');

    const dayofweek = get(condition, 'dayofweek');
    const date_type = dayofweek !== '0' ? '2' : '1';
    const month = get(condition, 'month');
    const day = get(condition, 'day');

    switch (timeperiod_type) {
      case '0':
        return {
          ...(timeperiod_type && { timeperiod_type }),
          ...(start_date && { start_date: dayjs.unix(start_date) }),
          ...(days && { days }),
          ...(hours && { hours }),
          ...(minutes && { minutes })
        };
      case '2':
        return {
          ...(timeperiod_type && { timeperiod_type }),
          ...(every && { every }),
          ...(start_time && { start_time }),
          ...(days && { days }),
          ...(hours && { hours }),
          ...(minutes && { minutes })
        };
      case '3':
        return {
          ...(timeperiod_type && { timeperiod_type }),
          ...(every && { every }),
          ...(dayofweek && { dayofweek: parseDayOfWeek(dayofweek) }),
          ...(start_time && { start_time }),
          ...(days && { days }),
          ...(hours && { hours }),
          ...(minutes && { minutes })
        };
      case '4':
        return {
          ...(timeperiod_type && { timeperiod_type }),
          ...(month && { month: parseNameOfMonth(month) }),
          ...(date_type && { date_type }),

          ...(dayofweek && { dayofweek: parseDayOfWeek(dayofweek) }),
          ...(every && { every }),
          ...(day && { day }),
          ...(start_time && { start_time }),

          ...(days && { days }),
          ...(hours && { hours }),
          ...(minutes && { minutes })
        };
    }
  });

  return {
    ...(name && { name }),
    ...(maintenance_type && { maintenance_type }),
    ...(description && { description }),
    ...(mappedTimeperiods && { timeperiods: mappedTimeperiods }),
    ...(active_since && { active_since: dayjs.unix(active_since) }),
    ...(active_till && { active_till: dayjs.unix(active_till) }),
    ...(!isEmpty(hosts) && { hosts }),
    ...(!isEmpty(groups) && { groups }),

    ...(tags_evaltype && { tags_evaltype }),
    ...(!isEmpty(tags) && { tags })
  };
}

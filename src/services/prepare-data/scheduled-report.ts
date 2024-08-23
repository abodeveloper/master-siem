import dayjs from 'dayjs';
import {
  ScheduledReportFormInterface,
  ScheduledReportInterface
} from 'interfaces/api/scheduled-report';
import { get, isEmpty } from 'lodash';
import { secondsToTime, timeToSeconds } from 'utils/time-formatter';

const weekdaysMapping = [
  { label: 'Sunday', value: 1 << 0 },
  { label: 'Monday', value: 1 << 1 },
  { label: 'Tuesday', value: 1 << 2 },
  { label: 'Wednesday', value: 1 << 3 },
  { label: 'Thursday', value: 1 << 4 },
  { label: 'Friday', value: 1 << 5 },
  { label: 'Saturday', value: 1 << 6 }
];

function getWeekdaysFromBinary(binaryValue: number): number[] {
  return weekdaysMapping
    .filter((day) => (binaryValue & day.value) === day.value)
    .map((day) => day.value);
}

function convertWeekdaysToBinary(weekdays: string[]): number {
  return weekdays.reduce((acc: any, curr: any) => acc | curr, 0);
}

export function prepareScheduledReportDto(item: ScheduledReportFormInterface) {
  const userid = get(item, 'userid');
  const name = get(item, 'name');
  const dashboardid = get(item, 'dashboardid');
  const period = get(item, 'period');
  const cycle = get(item, 'cycle');
  const weekdays = get(item, 'weekdays', []);
  const start_time = get(item, 'start_time');
  const active_since = get(item, 'active_since');
  const active_till = get(item, 'active_till');
  const subject = get(item, 'subject');
  const message = get(item, 'message');
  const description = get(item, 'description');
  const status = get(item, 'status');
  const users = get(item, 'users', []);
  const user_groups = get(item, 'user_groups', []);

  return {
    ...(userid && { userid }),
    ...(name && { name }),
    ...(dashboardid && { dashboardid }),
    ...(period && { period }),
    ...(cycle && { cycle }),
    ...(!isEmpty(weekdays) && cycle === '1' && { weekdays: convertWeekdaysToBinary(weekdays) }),
    ...(start_time && { start_time: timeToSeconds(start_time) }),
    ...(active_since && { active_since: dayjs(active_since).format('YYYY-MM-DD') }),
    ...(active_till && { active_till: dayjs(active_till).format('YYYY-MM-DD') }),
    ...(subject && { subject }),
    ...(message && { message }),
    ...(description && { description }),
    ...(typeof status === 'boolean' && { status: status ? 0 : 1 }),
    ...(!isEmpty(users) && { users }),
    ...(!isEmpty(user_groups) && { user_groups })
  };
}

export function prepareScheduledReportForEditDto(item: ScheduledReportInterface) {
  const userid = get(item, 'userid');
  const name = get(item, 'name');
  const dashboardid = get(item, 'dashboardid');
  const period = get(item, 'period');
  const cycle = get(item, 'cycle');
  const weekdays = get(item, 'weekdays');
  const start_time = secondsToTime(Number(get(item, 'start_time')));
  const active_since = get(item, 'active_since');
  const active_till = get(item, 'active_till');
  const subject = get(item, 'subject');
  const message = get(item, 'message');
  const description = get(item, 'description');
  const status = get(item, 'status');
  const users = get(item, 'users', []);
  const user_groups = get(item, 'user_groups', []);

  return {
    ...(userid && { userid }),
    ...(name && { name }),
    ...(dashboardid && { dashboardid }),
    ...(period && { period }),
    ...(cycle && { cycle }),
    ...(weekdays !== undefined && cycle === '1' && { weekdays: getWeekdaysFromBinary(weekdays) }),
    ...(start_time && { start_time }),
    ...(active_since && { active_since: dayjs(active_since) }),
    ...(active_till && { active_till: dayjs(active_till) }),
    ...(subject && { subject }),
    ...(message && { message }),
    ...(description && { description }),
    ...(status !== undefined && { status }),
    ...(!isEmpty(users) && { users }),
    ...(!isEmpty(user_groups) && { user_groups })
  };
}

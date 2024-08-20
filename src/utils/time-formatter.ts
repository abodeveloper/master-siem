import dayjs from 'dayjs';
import { INTERVALS } from './constants/interval.constant';

export function formatDateTime(timestamp: string, format = 'YYYY-MM-DD HH:mm') {
  if (Number(timestamp) > 0) {
    return dayjs(Number(timestamp) * 1000).format(format);
  } else {
    return 'Never';
  }
}

export const durationCounter = (from: number, till?: number): string => {
  let tillTimestamp = till || dayjs().unix(); // Agar till berilmagan bo'lsa, bugungi vaqt

  let seconds = tillTimestamp - from;

  const duration = [];
  for (let interval of INTERVALS) {
    let int = Math.floor(seconds / interval.sec);
    if (int >= 1) {
      duration.push(`${int}${interval.label}`);
    }
    if (duration.length === 3) {
      return duration.join(' ');
    }
    if (seconds > 0) {
      seconds -= int * interval.sec;
    }
  }

  return duration.join(' ');
};

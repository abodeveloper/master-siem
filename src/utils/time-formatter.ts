import dayjs from 'dayjs';
import { INTERVALS } from './constants/interval.constant';

export function formatDateTime(timestamp: string, format = 'YYYY-MM-DD HH:mm') {
  if (Number(timestamp) > 0) {
    return dayjs(Number(timestamp) * 1000).format(format);
  } else {
    return 'Never';
  }
}

export const durationCounter = (from: number | string, till?: number | string): string | null => {
  if (Number(from) === 0) return null; // Agar from 0 bo'lsa, null qaytar

  let tillTimestamp = Number(till) || dayjs().unix(); // Agar till berilmagan bo'lsa, bugungi vaqt

  let seconds = tillTimestamp - Number(from); // seconds manfiy yoki musbat bo'lishi mumkin

  const isNegative = seconds < 0; // Agar seconds manfiy bo'lsa, natijani manfiy qilamiz
  seconds = Math.abs(seconds); // seconds ni musbat qilamiz, lekin natijani manfiy yoki musbatligini saqlaymiz

  const duration = [];
  for (let interval of INTERVALS) {
    let int = Math.floor(seconds / interval.sec);
    if (int >= 1) {
      duration.push(`${int}${interval.label}`);
    }
    if (duration.length === 3) {
      return isNegative ? `-${duration.join(' ')}` : duration.join(' '); // Natijani manfiy yoki musbat qilib qaytar
    }
    if (seconds > 0) {
      seconds -= int * interval.sec;
    }
  }

  return isNegative ? `-${duration.join(' ')}` : duration.join(' '); // Natijani manfiy yoki musbat qilib qaytar
};

export function timeToSeconds(time: dayjs.Dayjs | null): number {
  if (!time) return 0;
  const hours = time.hour();
  const minutes = time.minute();
  return hours * 3600 + minutes * 60;
}

export function secondsToTime(seconds: number): any {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  const formattedHours = String(hours).padStart(2, '0');
  const formattedMinutes = String(minutes).padStart(2, '0');

  // dayjs yordamida vaqtni formatlash
  const time = dayjs(`${formattedHours}:${formattedMinutes}`, 'HH:mm'); // Sekundni 0 ga o'rnatamiz

  return time;
}

export function toTimestamp(dateString: string): number {
  return dayjs(dateString).unix();
}

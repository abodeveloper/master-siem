export const formatValueWithUnits = (value: any, units?: string): string => {
  if (value === null || value === undefined || value === '') return '-';

  const numericValue = Number(value);
  const isNumeric = !isNaN(numericValue);

  // Default birlik
  const unit = (units || '%').trim();

  // Raqam bo‘lmasa, shunchaki text sifatida qaytar
  if (!isNumeric) return `${value} ${unit}`;

  // Agar bayt bo‘lsa, mos birlikka aylantirish
  if (unit === 'B') {
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    let i = 0;
    let val = numericValue;
    while (val >= 1024 && i < sizes.length - 1) {
      val /= 1024;
      i++;
    }
    return `${val.toFixed(4).replace(/\.?0+$/, '')} ${sizes[i]}`;
  }

  // Oddiy holatlarda
  return `${numericValue.toFixed(4).replace(/\.?0+$/, '')} ${unit}`;
};

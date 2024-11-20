import type { TimeRangePickerProps } from 'antd';
import { DatePicker } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import React, { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
const { RangePicker } = DatePicker;

export interface CustomDateRangePickerProps extends TimeRangePickerProps {
  showTime?: boolean;
  selectedPreset?: string | null;
}

const StyledElement = styled(RangePicker)`
  /* Stil qo'shishingiz mumkin, hozircha bo'sh qoldirilgan */
`;

const rangePresets: TimeRangePickerProps['presets'] = [
  { label: 'Last 1 Day', value: [dayjs().subtract(1, 'day'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 2 Days', value: [dayjs().subtract(2, 'day'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 7 Days', value: [dayjs().subtract(7, 'day'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 30 Days', value: [dayjs().subtract(30, 'day'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 3 Months', value: [dayjs().subtract(3, 'month'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 6 Months', value: [dayjs().subtract(6, 'month'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 1 Year', value: [dayjs().subtract(1, 'year'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 2 Years', value: [dayjs().subtract(2, 'year'), dayjs()] as [Dayjs, Dayjs] },
  {
    label: 'Yesterday',
    value: [dayjs().subtract(1, 'day').startOf('day'), dayjs().subtract(1, 'day').endOf('day')] as [
      Dayjs,
      Dayjs
    ]
  },
  {
    label: 'Day Before Yesterday',
    value: [dayjs().subtract(2, 'day').startOf('day'), dayjs().subtract(2, 'day').endOf('day')] as [
      Dayjs,
      Dayjs
    ]
  },
  {
    label: 'This Day Last Week',
    value: [
      dayjs().subtract(1, 'week').startOf('day'),
      dayjs().subtract(1, 'week').endOf('day')
    ] as [Dayjs, Dayjs]
  },
  {
    label: 'Previous Week',
    value: [
      dayjs().subtract(1, 'week').startOf('week'),
      dayjs().subtract(1, 'week').endOf('week')
    ] as [Dayjs, Dayjs]
  },
  {
    label: 'Previous Month',
    value: [
      dayjs().subtract(1, 'month').startOf('month'),
      dayjs().subtract(1, 'month').endOf('month')
    ] as [Dayjs, Dayjs]
  },
  {
    label: 'Previous Year',
    value: [
      dayjs().subtract(1, 'year').startOf('year'),
      dayjs().subtract(1, 'year').endOf('year')
    ] as [Dayjs, Dayjs]
  },
  { label: 'Today', value: [dayjs().startOf('day'), dayjs().endOf('day')] as [Dayjs, Dayjs] },
  { label: 'Today So Far', value: [dayjs().startOf('day'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'This Week', value: [dayjs().startOf('week'), dayjs().endOf('week')] as [Dayjs, Dayjs] },
  { label: 'This Week So Far', value: [dayjs().startOf('week'), dayjs()] as [Dayjs, Dayjs] },
  {
    label: 'This Month',
    value: [dayjs().startOf('month'), dayjs().endOf('month')] as [Dayjs, Dayjs]
  },
  { label: 'This Month So Far', value: [dayjs().startOf('month'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'This Year', value: [dayjs().startOf('year'), dayjs().endOf('year')] as [Dayjs, Dayjs] },
  { label: 'This Year So Far', value: [dayjs().startOf('year'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 5 Minutes', value: [dayjs().subtract(5, 'minute'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 15 Minutes', value: [dayjs().subtract(15, 'minute'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 30 Minutes', value: [dayjs().subtract(30, 'minute'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 1 Hour', value: [dayjs().subtract(1, 'hour'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 3 Hours', value: [dayjs().subtract(3, 'hour'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 6 Hours', value: [dayjs().subtract(6, 'hour'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 12 Hours', value: [dayjs().subtract(12, 'hour'), dayjs()] as [Dayjs, Dayjs] }
];

const CustomDateRangePicker: React.FC<CustomDateRangePickerProps> = ({
  showTime = true,
  format = showTime ? 'YYYY/MM/DD HH:mm' : 'YYYY/MM/DD',
  onChange,
  selectedPreset = null,
  value = [],
  ...rest
}) => {
  const [activePreset, setActivePreset] = useState<string | null>(selectedPreset);
  const [dates, setDates] = useState<[Dayjs | null, Dayjs | null]>([]);

  useEffect(() => {
    // Agar selectedPreset bor bo'lsa, presetga mos qiymatni belgilash
    if (selectedPreset) {
      const preset = rangePresets.find((preset) => preset.label === selectedPreset);
      if (preset) {
        setDates(preset.value);
      } else {
        setDates(value);
      }
    }
  }, [selectedPreset]);

  const onPresetClick = (label: string, value: [Dayjs, Dayjs]) => {
    setActivePreset(label);
    if (onChange) {
      const unixDates = value.map((date) => date.unix()) as [number, number];
      onChange(unixDates as unknown as [Dayjs, Dayjs], [
        value[0].format(format),
        value[1].format(format)
      ]);
    }
  };

  const onRangeChange = (dates: null | (Dayjs | null)[], dateStrings: [string, string]) => {
    setActivePreset(null);
    setDates(dates as [Dayjs | null, Dayjs | null]);

    if (onChange && dates) {
      const unixDates = dates.map((date) => (date ? date.unix() : null)) as [
        number | null,
        number | null
      ];
      onChange(unixDates as unknown as [Dayjs, Dayjs], dateStrings);
    }
  };

  const memoizedPresets = useMemo(
    () =>
      rangePresets.map((preset) => ({
        ...preset,
        label: (
          <span
            key={preset.label}
            style={{
              fontWeight: activePreset === preset.label ? 'bold' : 'normal',
              textDecoration: activePreset === preset.label ? 'underline' : 'none',
              cursor: 'pointer'
            }}
            onClick={() => onPresetClick(preset.label, preset.value)}>
            {preset.label}
          </span>
        )
      })),
    [activePreset]
  );

  return (
    <StyledElement
      showTime={showTime}
      format={format}
      value={dates}
      presets={memoizedPresets}
      onChange={onRangeChange}
      {...rest}
    />
  );
};

export default CustomDateRangePicker;

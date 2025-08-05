import type { TimeRangePickerProps } from 'antd';
import { DatePicker } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import { isEmpty } from 'lodash';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Trans } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import styled from 'styled-components';
const { RangePicker } = DatePicker;

export interface CustomDateRangePickerProps
  extends Omit<TimeRangePickerProps, 'onChange' | 'value'> {
  showTime?: boolean;
  value: [number | null, number | null];
  timeInterval?: string;
}

const StyledElement = styled(RangePicker)`
  /* Stil qo'shishingiz mumkin, hozircha bo'sh qoldirilgan */
`;

export const rangePresets: { label: JSX.Element; value: [Dayjs, Dayjs]; key: string }[] = [
  // {
  //   label: <Trans>Last 5 Seconds</Trans>,
  //   value: [dayjs().subtract(2, 'second'), dayjs()] as [Dayjs, Dayjs],
  //   key: '2s'
  // },
  {
    label: <Trans ns="calendar">Last 1 Hour</Trans>,
    value: [dayjs().subtract(1, 'hour'), dayjs()] as [Dayjs, Dayjs],
    key: '1h'
  },
  {
    label: <Trans ns="calendar">Last 3 Hours</Trans>,
    value: [dayjs().subtract(3, 'hour'), dayjs()] as [Dayjs, Dayjs],
    key: '3h'
  },
  {
    label: <Trans ns="calendar">Last 6 Hours</Trans>,
    value: [dayjs().subtract(6, 'hour'), dayjs()] as [Dayjs, Dayjs],
    key: '6h'
  },
  {
    label: <Trans ns="calendar">Last 12 Hours</Trans>,
    value: [dayjs().subtract(12, 'hour'), dayjs()] as [Dayjs, Dayjs],
    key: '12h'
  },
  {
    label: <Trans ns="calendar">Last 1 Day</Trans>,
    value: [dayjs().subtract(1, 'day'), dayjs()] as [Dayjs, Dayjs],
    key: '1d'
  },
  {
    label: <Trans ns="calendar">Last 2 Days</Trans>,
    value: [dayjs().subtract(2, 'day'), dayjs()] as [Dayjs, Dayjs],
    key: '2d'
  },
  {
    label: <Trans ns="calendar">Last 7 Days</Trans>,
    value: [dayjs().subtract(7, 'day'), dayjs()] as [Dayjs, Dayjs],
    key: '7d'
  },
  {
    label: <Trans ns="calendar">Last 30 Days</Trans>,
    value: [dayjs().subtract(30, 'day'), dayjs()] as [Dayjs, Dayjs],
    key: '30d'
  },
  {
    label: <Trans ns="calendar">Last 3 Months</Trans>,
    value: [dayjs().subtract(3, 'month'), dayjs()] as [Dayjs, Dayjs],
    key: '3m'
  },
  {
    label: <Trans ns="calendar">Last 6 Months</Trans>,
    value: [dayjs().subtract(6, 'month'), dayjs()] as [Dayjs, Dayjs],
    key: '6m'
  },
  {
    label: <Trans ns="calendar">Last 1 Year</Trans>,
    value: [dayjs().subtract(1, 'year'), dayjs()] as [Dayjs, Dayjs],
    key: '1y'
  },
  {
    label: <Trans ns="calendar">Last 2 Years</Trans>,
    value: [dayjs().subtract(2, 'year'), dayjs()] as [Dayjs, Dayjs],
    key: '2y'
  },
  {
    label: <Trans ns="calendar">Yesterday</Trans>,
    value: [dayjs().subtract(1, 'day').startOf('day'), dayjs().subtract(1, 'day').endOf('day')] as [
      Dayjs,
      Dayjs
    ],
    key: 'yesterday'
  },
  {
    label: <Trans ns="calendar">Day Before Yesterday</Trans>,
    value: [dayjs().subtract(2, 'day').startOf('day'), dayjs().subtract(2, 'day').endOf('day')] as [
      Dayjs,
      Dayjs
    ],
    key: 'day_before_yesterday'
  },
  {
    label: <Trans ns="calendar">This Day Last Week</Trans>,
    value: [
      dayjs().subtract(1, 'week').startOf('day'),
      dayjs().subtract(1, 'week').endOf('day')
    ] as [Dayjs, Dayjs],
    key: 'this_day_last_week'
  },
  {
    label: <Trans ns="calendar">Previous Week</Trans>,
    value: [
      dayjs().subtract(1, 'week').startOf('week'),
      dayjs().subtract(1, 'week').endOf('week')
    ] as [Dayjs, Dayjs],
    key: 'previous_week'
  },
  {
    label: <Trans ns="calendar">Previous Month</Trans>,
    value: [
      dayjs().subtract(1, 'month').startOf('month'),
      dayjs().subtract(1, 'month').endOf('month')
    ] as [Dayjs, Dayjs],
    key: 'previous_month'
  },
  {
    label: <Trans ns="calendar">Previous Year</Trans>,
    value: [
      dayjs().subtract(1, 'year').startOf('year'),
      dayjs().subtract(1, 'year').endOf('year')
    ] as [Dayjs, Dayjs],
    key: 'previous_year'
  },
  {
    label: <Trans ns="calendar">Today</Trans>,
    value: [dayjs().startOf('day'), dayjs().endOf('day')] as [Dayjs, Dayjs],
    key: 'today'
  },
  {
    label: <Trans ns="calendar">Today So Far</Trans>,
    value: [dayjs().startOf('day'), dayjs()] as [Dayjs, Dayjs],
    key: 'today_so_far'
  },
  {
    label: <Trans ns="calendar">This Week</Trans>,
    value: [dayjs().startOf('week'), dayjs().endOf('week')] as [Dayjs, Dayjs],
    key: 'this_week'
  },
  {
    label: <Trans ns="calendar">This Week So Far</Trans>,
    value: [dayjs().startOf('week'), dayjs()] as [Dayjs, Dayjs],
    key: 'this_week_so_far'
  },
  {
    label: <Trans ns="calendar">This Month</Trans>,
    value: [dayjs().startOf('month'), dayjs().endOf('month')] as [Dayjs, Dayjs],
    key: 'this_month'
  },
  {
    label: <Trans ns="calendar">This Month So Far</Trans>,
    value: [dayjs().startOf('month'), dayjs()] as [Dayjs, Dayjs],
    key: 'this_month_so_far'
  },
  {
    label: <Trans ns="calendar">This Year</Trans>,
    value: [dayjs().startOf('year'), dayjs().endOf('year')] as [Dayjs, Dayjs],
    key: 'this_year'
  },
  {
    label: <Trans ns="calendar">This Year So Far</Trans>,
    value: [dayjs().startOf('year'), dayjs()] as [Dayjs, Dayjs],
    key: 'this_year_so_far'
  },
  {
    label: <Trans ns="calendar">Last 5 Minutes</Trans>,
    value: [dayjs().subtract(5, 'minute'), dayjs()] as [Dayjs, Dayjs],
    key: '5m'
  },
  {
    label: <Trans ns="calendar">Last 15 Minutes</Trans>,
    value: [dayjs().subtract(15, 'minute'), dayjs()] as [Dayjs, Dayjs],
    key: '15m'
  },
  {
    label: <Trans ns="calendar">Last 30 Minutes</Trans>,
    value: [dayjs().subtract(30, 'minute'), dayjs()] as [Dayjs, Dayjs],
    key: '30m'
  }
];

const CustomDateRangePicker: React.FC<CustomDateRangePickerProps> = ({
  showTime = true,
  format = showTime ? 'YYYY/MM/DD HH:mm' : 'YYYY/MM/DD',
  timeInterval = 'CUSTOM',
  value = [],
  ...rest
}) => {
  const activePresetRef = useRef(timeInterval);
  const [dates, setDates] = useState<[Dayjs | null, Dayjs | null] | null>();

  const isPresetClickRef = useRef(false);

  const [searchParams, setSearchParams] = useSearchParams();

  const handleDateChange = (
    dates: [number | null, number | null] | null,
    selectedPreset?: string
  ) => {
    setSearchParams(
      (params) => {
        // `time_interval`ni sozlash yoki o'chirish
        if (selectedPreset) {
          params.set('time_interval', selectedPreset);
        }

        // `time_from` va `time_till`ni sozlash
        if (dates && !isEmpty(dates)) {
          if (dates[0]) {
            params.set('time_from', dates[0].toString());
          }

          if (dates[1]) {
            params.set('time_till', dates[1].toString());
          }
        } else {
        }

        // Mavjud boshqa parametrlarni o'zgarmagan holda qoldirish
        return params;
      },
      { replace: true }
    );
  };

  useEffect(() => {
    if (timeInterval) {
      isPresetClickRef.current = true;
      const preset = rangePresets.find((preset) => preset.key === timeInterval);
      if (preset) {
        const unixDates: [number | null, number | null] = [
          preset.value[0] ? preset.value[0].unix() : null,
          preset.value[1] ? preset.value[1].unix() : null
        ];
        activePresetRef.current = timeInterval;
        setDates(preset.value);
        handleDateChange(unixDates, timeInterval);
        console.log(timeInterval, unixDates);
      } else {
        const dates: [Dayjs | null, Dayjs | null] = [
          value[0] ? dayjs.unix(value[0]) : null,
          value[1] ? dayjs.unix(value[1]) : null
        ];
        activePresetRef.current = 'CUSTOM';
        setDates(dates);
        handleDateChange(value, activePresetRef.current);
      }
      setTimeout(() => {
        isPresetClickRef.current = false;
      }, 0);
    }
  }, [timeInterval]);

  const handlePresetClick = (key: string, value: [Dayjs, Dayjs]) => {
    isPresetClickRef.current = true; // Preset bosilganini belgilaymiz
    activePresetRef.current = key;
    setDates(value);
    const unixDates: [number | null, number | null] = [
      value[0]?.unix() || null,
      value[1]?.unix() || null
    ];
    handleDateChange(unixDates, activePresetRef.current);
    // Qisqa fursatga flagni qayta o'chiramiz
    setTimeout(() => {
      isPresetClickRef.current = false;
    }, 0);
  };

  const handleRangeChange = (selectedDates: [Dayjs | null, Dayjs | null] | null) => {
    if (isPresetClickRef.current) return; // Agar preset bosilgan bo'lsa, hech narsa qilmaymiz
    if (selectedDates) {
      activePresetRef.current = 'CUSTOM';
      const unixDates: [number | null, number | null] = [
        selectedDates[0]?.unix() || null,
        selectedDates[1]?.unix() || null
      ];
      setDates(selectedDates);
      handleDateChange(unixDates, activePresetRef.current);
    }
  };

  const memoizedPresets = useMemo(
    () =>
      rangePresets.map((preset, index) => ({
        ...preset,
        label: (
          <div
            key={index}
            className={`ant-picker-presets-item  ${
              activePresetRef.current === preset.key ? 'active' : ''
            }`}
            onClick={(e) => {
              handlePresetClick(preset.key, preset.value);
            }}>
            {preset.label}
          </div>
        )
      })),
    [activePresetRef.current]
  );

  return (
    <StyledElement
      showTime={showTime}
      format={format}
      value={dates}
      presets={memoizedPresets}
      onChange={handleRangeChange}
      {...rest}
    />
  );
};

export default CustomDateRangePicker;

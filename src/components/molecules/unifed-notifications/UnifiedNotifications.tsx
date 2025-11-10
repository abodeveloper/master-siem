import React, { useEffect, useState, useRef } from 'react';
import { Card, Button, Tag } from 'antd';
import { CloseOutlined, UsbOutlined, SoundOutlined, AudioMutedOutlined } from '@ant-design/icons';
import { useQuery } from 'react-query';
import ApiService from 'api/ApiService';
import dayjs from 'dayjs';
import useUserSettingsStore from 'store/useUserSettingsStore';
import useSeverityInfo from 'hooks/helpers/useSeverityInfo';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// MOCK DATA (API bo'sh bo'lsa, shu ishlaydi)
const MOCK_DATA = {
  notifications: [],
  usb_notifications: [
    {
      id: '12',
      pc_id: '9FB51F31747DFC6C8E5ABA736287C7DF',
      event_type: 'connected',
      device_name: 'SanDisk Ultra USB 3.0',
      manufacturer: 'SanDisk',
      serial_number: '4C530001234567890123',
      pnp_device_id: 'USB\\VID_0781&PID_5581\\4C530001234567890123',
      class: 'DiskDrive',
      description: 'USB Mass Storage Device',
      created_at: '2025-10-27 14:40:03',
      timestamp: 1761558003
    }
  ],
  settings: {
    enabled: false,
    alarm_timeout: -1,
    msg_recovery_timeout: 60,
    msg_timeout: 60,
    muted: false,
    severity_styles: {
      '-1': 'normal-bg',
      '3': 'average-bg',
      '5': 'disaster-bg',
      '4': 'high-bg',
      '1': 'info-bg',
      '0': 'na-bg',
      '2': 'warning-bg'
    },
    files: {
      '-1': 'alarm_ok.mp3',
      '3': 'alarm_average.mp3',
      '5': 'alarm_disaster.mp3',
      '4': 'alarm_high.mp3',
      '1': 'alarm_information.mp3',
      '0': 'no_sound.mp3',
      '2': 'alarm_warning.mp3'
    }
  }
};

// Utility: HTML teglarni olib tashlash
const stripHtml = (html: string): string => {
  return html.replace(/<[^>]+>/g, '').trim();
};

// USB Notification Interface
interface UsbNotification {
  id: string;
  pc_id: string;
  event_type: 'connected' | 'disconnected' | string;
  device_name: string;
  manufacturer: string;
  serial_number: string;
  pnp_device_id: string;
  class: string;
  description: string;
  created_at: string;
  timestamp: number;
}

// Problem Notification Interface
interface ProblemNotification {
  eventid: string;
  resolved: number;
  severity: number;
  title: string;
  body: string | string[];
}

// API javobi tipi
interface ApiResponse {
  usb_notifications?: UsbNotification[];
  notifications?: ProblemNotification[];
}

// USB Card
const UsbNotificationCard: React.FC<{
  notification: UsbNotification;
  onClose: (id: string) => void;
}> = ({ notification, onClose }) => {
  const { t } = useTranslation();

  const color = notification.event_type === 'connected' ? '#52c41a' : '#ff4d4f';
  const label =
    notification.event_type === 'connected' ? t('USB connected') : t('USB disconnected');

  return (
    <Card
      style={{ width: 340, marginBottom: 10 }}
      title={
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <UsbOutlined style={{ color }} />
          <span style={{ fontWeight: 600, color }}>{label}</span>
        </div>
      }
      extra={
        <Button type="text" icon={<CloseOutlined />} onClick={() => onClose(notification.id)} />
      }>
      <div style={{ borderLeft: `4px solid ${color}`, paddingLeft: 10 }}>
        <div style={{ marginBottom: 6 }}>
          <strong>{t('Device')}:</strong> {notification.device_name}
        </div>
        <div style={{ marginBottom: 6 }}>
          <strong>{t('Manufacturer')}:</strong> {notification.manufacturer}
        </div>
        <div style={{ marginBottom: 6 }}>
          <strong>{t('Serial')}:</strong> {notification.serial_number}
        </div>
        <div style={{ marginBottom: 6 }}>
          <strong>{t('Description')}:</strong> {notification.description}
        </div>
        <Tag color={color} style={{ marginTop: 5 }}>
          {dayjs(notification.created_at).format('YYYY-MM-DD HH:mm:ss')}
        </Tag>
      </div>
    </Card>
  );
};

// Problem Card
const ProblemNotificationCard: React.FC<{
  notification: ProblemNotification;
  isMuted: boolean;
  onClose: (eventid: string) => void;
  onToggleMute: () => void;
}> = ({ notification, isMuted, onClose, onToggleMute }) => {
  const { severityName, severityColor } = useSeverityInfo({ severity: notification.severity });

  const cleanedTitle = stripHtml(notification.title);
  const cleanedBody = Array.isArray(notification.body)
    ? notification.body.map(stripHtml).join(' ')
    : stripHtml(notification.body);

  return (
    <Card
      style={{ width: 300, marginBottom: 10 }}
      title={
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Button
            type="text"
            icon={isMuted ? <AudioMutedOutlined /> : <SoundOutlined />}
            onClick={onToggleMute}
            style={{ marginRight: '10px' }}
          />
        </div>
      }
      extra={
        <Button
          type="text"
          icon={<CloseOutlined />}
          onClick={() => onClose(notification.eventid)}
        />
      }>
      <div style={{ padding: '10px', borderLeft: `4px solid ${severityColor}` }}>
        <div
          style={{
            fontWeight: 'bold',
            marginBottom: '5px',
            display: 'flex',
            alignItems: 'center',
            gap: '5px'
          }}>
          Problem on
          <NavLink
            to={`/monitoring/problems/${notification.eventid}`}
            style={{ textDecoration: 'none' }}>
            {cleanedTitle}
          </NavLink>
        </div>
        <div>{cleanedBody}</div>
      </div>
    </Card>
  );
};

// Yagona komponent
const UnifiedNotifications: React.FC = () => {
  const userSettings = useUserSettingsStore((state) => state.userSettings);
  const [visibleUsb, setVisibleUsb] = useState<UsbNotification[]>([]);
  const [visibleProblems, setVisibleProblems] = useState<ProblemNotification[]>([]);
  const [isMuted, setIsMuted] = useState(false);
  const audioRefs = useRef<Map<string, HTMLAudioElement>>(new Map());

  const { data } = useQuery({
    queryKey: ['notifications-all'],
    queryFn: () => ApiService.AnyRequest('notification.get', {}),
    refetchInterval: 300000 // 5 daqiqa
  });

  //   const data = MOCK_DATA;

  const usbNotifications: UsbNotification[] = data?.usb_notifications || [];
  const problemNotifications: ProblemNotification[] = data?.notifications || [];

  // === USB NOTIFICATIONS LOGIC ===
  useEffect(() => {
    if (!usbNotifications.length) return;

    const newVisible = [
      ...visibleUsb,
      ...usbNotifications.filter((n) => !visibleUsb.some((v) => v.id === n.id))
    ];
    setVisibleUsb(newVisible);

    const timer = setTimeout(() => {
      setVisibleUsb((prev) =>
        prev.filter((n) => !usbNotifications.some((newN) => newN.id === n.id))
      );
    }, 60000); // 60 soniya

    return () => clearTimeout(timer);
  }, [usbNotifications]);

  // === PROBLEM NOTIFICATIONS LOGIC ===
  const soundsConfig = userSettings?.messages
    ? Object.fromEntries(
        Object.entries(userSettings.messages)
          .filter(([key]) => key.startsWith('sounds.'))
          .map(([key, value]) => [key.replace('sounds.', ''), value])
      )
    : {};

  useEffect(() => {
    if (!problemNotifications.length || userSettings?.messages?.enabled !== '1') return;

    const newVisible = [
      ...visibleProblems,
      ...problemNotifications.filter((n) => !visibleProblems.some((v) => v.eventid === n.eventid))
    ];
    setVisibleProblems(newVisible);

    problemNotifications.forEach(handleAudio);

    const timeoutSeconds = parseInt(userSettings.messages?.timeout || '60', 10) * 1000;
    const timer = setTimeout(() => {
      setVisibleProblems((prev) =>
        prev.filter((n) => !problemNotifications.some((newN) => newN.eventid === n.eventid))
      );
    }, timeoutSeconds);

    return () => clearTimeout(timer);
  }, [problemNotifications, userSettings?.messages?.enabled]);

  const handleAudio = (notification: ProblemNotification) => {
    if (!soundsConfig || Object.keys(soundsConfig).length === 0 || isMuted) return;

    const severity = notification.severity;
    let soundFile: string | undefined;

    const triggersRecovery = userSettings?.messages?.['triggers.recovery'];
    const triggersSeverities = userSettings?.messages?.['triggers.severities'];

    if (notification.resolved === 1 && triggersRecovery === '1') {
      soundFile = soundsConfig.recovery;
    } else if (notification.resolved === 0 && triggersSeverities?.[severity] === '1') {
      soundFile = soundsConfig[severity.toString()];
    } else {
      return;
    }

    if (!soundFile || soundFile === 'no_sound.mp3') return;

    const audioPath = `/audio/${soundFile}`;
    const audio = new Audio(audioPath);
    audioRefs.current.set(notification.eventid, audio);

    audio.onended = () => audioRefs.current.delete(notification.eventid);
    audio.play().catch(() => {});

    const repeatValue = soundsConfig.repeat || '1';
    const timeoutSeconds = parseInt(userSettings?.messages?.timeout || '60', 10) * 1000;

    if (repeatValue === '10') {
      const interval = setInterval(() => audio.play().catch(() => {}), 10000);
      setTimeout(() => clearInterval(interval), timeoutSeconds);
    } else if (repeatValue === '-1') {
      audio.loop = true;
      setTimeout(() => {
        audio.pause();
        audio.currentTime = 0;
      }, timeoutSeconds);
    }
  };

  const handleCloseUsb = (id: string) => {
    setVisibleUsb((prev) => prev.filter((n) => n.id !== id));
  };

  const handleCloseProblem = (eventid: string) => {
    const audio = audioRefs.current.get(eventid);
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      audioRefs.current.delete(eventid);
    }
    setVisibleProblems((prev) => prev.filter((n) => n.eventid !== eventid));
  };

  const toggleMute = () => {
    setIsMuted((prev) => {
      const newMuted = !prev;
      if (newMuted) {
        audioRefs.current.forEach((audio) => audio.pause());
      } else {
        visibleProblems.forEach(handleAudio);
      }
      return newMuted;
    });
  };

  if (visibleUsb.length === 0 && visibleProblems.length === 0) return null;

  return (
    <div style={{ position: 'fixed', top: 10, right: 10, zIndex: 1000, display: 'flex', gap: 10 }}>
      {/* USB Notifications (o'ngdan 350px chapda) */}
      {visibleUsb.length > 0 && (
        <div style={{ position: 'fixed', top: 10, right: 360 }}>
          {visibleUsb.map((notification) => (
            <UsbNotificationCard
              key={notification.id}
              notification={notification}
              onClose={handleCloseUsb}
            />
          ))}
        </div>
      )}

      {/* Problem Notifications (eng o'ngda) */}
      {visibleProblems.length > 0 && (
        <div>
          {visibleProblems.map((notification) => (
            <ProblemNotificationCard
              key={notification.eventid}
              notification={notification}
              isMuted={isMuted}
              onClose={handleCloseProblem}
              onToggleMute={toggleMute}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default UnifiedNotifications;

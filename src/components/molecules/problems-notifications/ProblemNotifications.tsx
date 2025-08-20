import React, { useEffect, useState, useRef } from 'react';
import useUserSettingsStore from 'store/useUserSettingsStore';
import { Card, Button } from 'antd';
import { CloseOutlined, SoundOutlined, AudioMutedOutlined } from '@ant-design/icons';
import useSeverityInfo from 'hooks/helpers/useSeverityInfo';
import { NavLink } from 'react-router-dom';
import { useQuery } from 'react-query';
import ApiService from 'api/ApiService';

// Utility function to strip HTML tags and extract plain text
const stripHtml = (html: string): string => {
  // Remove HTML tags using regex
  const cleanText = html.replace(/<[^>]+>/g, '');
  // Optionally, clean up extra spaces or special characters
  return cleanText.trim();
};

interface Notification {
  eventid: string;
  resolved: number;
  severity: number;
  title: string;
  body: string | string[]; // Update to handle body as string or array of strings
}

interface MessagesSettings {
  enabled: string;
  timeout: string;
  [key: string]: any;
}

const NotificationCard: React.FC<{
  notification: Notification;
  isMuted: boolean;
  onClose: (eventid: string) => void;
  onToggleMute: () => void;
}> = ({ notification, isMuted, onClose, onToggleMute }) => {
  const { severityName, severityColor } = useSeverityInfo({ severity: notification.severity });

  // Process title
  const cleanedTitle = stripHtml(notification.title);

  // Process body (handle both string and array cases)
  const cleanedBody = Array.isArray(notification.body)
    ? notification.body.map((item) => stripHtml(item)).join(' ')
    : stripHtml(notification.body);

  return (
    <Card
      key={notification.eventid}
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
      style={{ width: 300, marginBottom: 10 }}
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
          <NavLink to={`/monitoring/problems/${notification.eventid}`} style={{ textDecoration: 'none' }}>
            {cleanedTitle}
          </NavLink>
        </div>
        <div>{cleanedBody}</div>
      </div>
    </Card>
  );
};

const ProblemNotifications: React.FC = () => {
  const userSettings = useUserSettingsStore((state) => state.userSettings);
  const [visibleNotifications, setVisibleNotifications] = useState<Notification[]>([]);
  const [isMuted, setIsMuted] = useState(false);
  const audioRefs = useRef<Map<string, HTMLAudioElement>>(new Map());

  const { data, isLoading, isError } = useQuery({
    queryKey: ['notifications'],
    queryFn: () => ApiService.AnyRequest('notification.get', {}),
    refetchInterval: 300000
  });

  const notifications: Notification[] = data?.notifications || [];

  const soundsConfig = userSettings?.messages
    ? Object.fromEntries(
        Object.entries(userSettings.messages)
          .filter(([key]) => key.startsWith('sounds.'))
          .map(([key, value]) => [key.replace('sounds.', ''), value])
      )
    : {};

  useEffect(() => {
    if (notifications?.length > 0 && userSettings?.messages?.enabled === '1') {
      const newVisible = [
        ...visibleNotifications,
        ...notifications.filter(
          (n: Notification) => !visibleNotifications.some((v) => v.eventid === n.eventid)
        )
      ];
      setVisibleNotifications(newVisible);

      notifications.forEach((notification: Notification) => {
        handleAudio(notification);
      });

      const timeoutSeconds = parseInt(userSettings.messages?.timeout || '60', 10) * 1000;
      const timer = setTimeout(() => {
        setVisibleNotifications((prev) =>
          prev.filter(
            (n) => !notifications.some((newN: Notification) => newN.eventid === n.eventid)
          )
        );
      }, timeoutSeconds);

      return () => clearTimeout(timer);
    }
  }, [notifications, userSettings?.messages?.enabled]);

  const handleAudio = (notification: Notification) => {
    if (!soundsConfig || Object.keys(soundsConfig).length === 0) return;
    if (isMuted) return;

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

    audio.onended = () => {
      audioRefs.current.delete(notification.eventid);
    };

    const repeatValue = soundsConfig.repeat || '1';
    const timeoutSeconds = parseInt(userSettings?.messages?.timeout || '60', 10) * 1000;

    audio.play().catch(() => {});

    if (repeatValue === '10') {
      const interval = setInterval(() => {
        audio.play().catch(() => {});
      }, 10000);
      setTimeout(() => clearInterval(interval), timeoutSeconds);
    } else if (repeatValue === '-1') {
      audio.loop = true;
      setTimeout(() => {
        audio.pause();
        audio.currentTime = 0;
      }, timeoutSeconds);
    }
  };

  const handleClose = (eventid: string) => {
    const audio = audioRefs.current.get(eventid);
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      audioRefs.current.delete(eventid);
    }
    setVisibleNotifications((prev) => prev.filter((n) => n.eventid !== eventid));
  };

  const toggleMute = () => {
    setIsMuted((prev) => {
      const newMuted = !prev;
      if (newMuted) {
        audioRefs.current.forEach((audio) => audio.pause());
      } else {
        visibleNotifications.forEach((notification) => handleAudio(notification));
      }
      return newMuted;
    });
  };

  if (visibleNotifications.length === 0) return null;

  return (
    <div style={{ position: 'fixed', top: '10px', right: '10px', zIndex: 1000 }}>
      {visibleNotifications.map((notification) => (
        <NotificationCard
          key={notification.eventid}
          notification={notification}
          isMuted={isMuted}
          onClose={handleClose}
          onToggleMute={toggleMute}
        />
      ))}
    </div>
  );
};

export default ProblemNotifications;

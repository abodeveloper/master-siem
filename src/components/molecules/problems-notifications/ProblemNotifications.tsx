import React, { useEffect, useRef } from 'react';
import { notification } from 'antd';
import useUserSettingsStore from 'store/useUserSettingsStore';

const ProblemNotifications = () => {
  const lastEventIdRef = useRef(null);
  const audioRef = useRef(new Audio());

  // Foydalanuvchi sozlamalarini olish
  const userSettings = useUserSettingsStore((state) => state.userSettings);

  // Test ma'lumotlari (keyinchalik API bilan almashtirish mumkin)
  const notifications = [
    {
      eventid: '13130234',
      resolved: 0,
      severity: 4,
      title: 'SW-100.101',
      body: 'D-Link DES_DGS Switch: Unavailable by ICMP ping'
    }
  ];

  // Severity ga mos audio fayllar
  const severitySounds = {
    0: 'no_sound.mp3',
    1: 'alarm_information.mp3',
    2: 'alarm_warning.mp3',
    3: 'alarm_average.mp3',
    4: 'alarm_high.mp3',
    5: 'alarm_disaster.mp3'
  };

  // Audio faylini tanlash
  const getAudioFile = (severity) => {
    const sounds = userSettings?.messages?.sounds || {};
    return `/audio/${sounds[severity] || severitySounds[severity] || 'no_sound.mp3'}`;
  };

  // Ovoz holatini boshqarish
  const [isMuted, setIsMuted] = React.useState(false);

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (isMuted) {
      audioRef.current.play(); // Ovoz yoqilganda qayta ijro etish
    } else {
      audioRef.current.pause();
    }
  };

  // Audio ijro etish
  const playAudio = (audioFile) => {
    // if (isMuted) return;
    audioRef.current.src = audioFile;
    audioRef.current.oncanplaythrough = () => {
      audioRef.current.play().catch((err) => {
        console.error('Audio ijro xatosi:', audioFile, err);
        notification.error({
          message: 'Audio Xatosi',
          description: `Audio faylni ijro etishda xato: ${audioFile}.`,
          duration: 5
        });
      });
    };
    audioRef.current.onerror = (e) => {
      console.error('Audio yuklash xatosi:', audioFile, e);
      notification.error({
        message: 'Audio Yuklash Xatosi',
        description: `Audio fayl yuklanmadi: ${audioFile}.`,
        duration: 5
      });
    };
  };

  useEffect(() => {
    if (!userSettings?.messages?.enabled) return;

    notifications.forEach((alert) => {
      const { eventid, severity, resolved, title, body } = alert;

      // Takrorlanishni oldini olish
      if (lastEventIdRef.current === eventid) return;
      lastEventIdRef.current = eventid;

      // Severity tekshiruvi
      const severities = userSettings?.messages?.triggers?.severities || Array(6).fill('1');
      if (severities[severity] !== '1' && resolved !== 1) return;

      // Bildirishnoma ko‘rsatish
      notification.error({
        message: 'Yangi Muammo',
        description: `<strong>${title}</strong><br/>${body}`,
        duration: 0, // Doimiy ko‘rinadi, qo‘lda yopish kerak
        onClose: () => {
          if (!isMuted) audioRef.current.pause();
        }
      });

      // Audio ijro etish
      const audioFile = getAudioFile(severity);
      playAudio(audioFile);
    });
  }, [userSettings, notifications, isMuted]);

  return (
    <div className="notification-controls">
      <button onClick={toggleMute}>Ovoz: {isMuted ? 'O‘chirilgan' : 'Yoqilgan'}</button>
    </div>
  );
};

export default ProblemNotifications;

import { Button, Col, Flex, Form, Input, Row } from 'antd';
import { UserGroupMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import useOptions from 'hooks/api/useOptions';
import { useRef, useTransition } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const MessagingForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();

  const {
    control,
    watch,
    formState: { errors }
  } = useFormContext();

  const SOUND_OPTIONS = [
    { label: 'Alarm average', value: "alarm_average.mp3" },
    { label: 'Alarm disaster', value: "alarm_disaster.mp3" },
    { label: 'Alarm high', value: "alarm_high.mp3" },
    { label: 'Alarm information', value: "alarm_information.mp3" },
    { label: 'Alarm ok', value: "alarm_ok.mp3" },
    { label: 'Alarm warning', value: "alarm_warning.mp3" },
    { label: 'No sound', value: "no_sound.mp3" }
  ];

  const isDisabled = readOnly || !watch('messages.enabled');

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handlePlay = (soundValue: string) => {
    const filename = soundValue?.replaceAll('"', '');
    if (!filename || filename === 'no_sound.mp3') return;

    // Agar audio allaqachon o'ynayotgan bo'lsa, to'xtatamiz
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const audio = new Audio(`/audio/${filename}`);
    audio.loop = true; // 🔁 doimiy takrorlash
    audioRef.current = audio;
    audio.play();
  };

  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
  };


  return (
    <Row gutter={[20, 20]}>
      <Col span={24}>
        <Row gutter={[20, 20]}>
          <Col span={12}>
            <Form.Item
              label={t('Frontend messaging')}
              {...getValidationStatus(errors, 'messages.enabled')}
              required={false}>
              <Controller
                name="messages.enabled"
                control={control}
                render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
              />
            </Form.Item>
          </Col>
        </Row>
      </Col>

      <Col span={24}>
        <Row gutter={[20, 20]}>
          <Col span={6}>
            <Form.Item
              label={t('Play sound')}
              {...getValidationStatus(errors, 'messages.sounds_repeat')}
              required={false}>
              <Controller
                name="messages.sounds_repeat"
                control={control}
                render={({ field }) => (
                  <CustomSelect
                    {...field}
                    options={[
                      { label: t('Once'), value: '1' },
                      { label: t('10 seconds'), value: '10' },
                      { label: t('Message timeout'), value: '-1' }
                    ]}
                    showSearch={false}
                    disabled={isDisabled}
                  />
                )}
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              label={t('Message timeout')}
              {...getValidationStatus(errors, 'messages.timeout')}
              required={true}>
              <Controller
                name="messages.timeout"
                control={control}
                render={({ field }) => <CustomInput {...field} disabled={isDisabled} />}
              />
            </Form.Item>
          </Col>
        </Row>
      </Col>

      <Col span={24}>
        <Form.Item label={t('Trigger severity')} required={false}>
          <Row gutter={[20, 20]}>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Recovery')}
                    {...getValidationStatus(errors, 'messages.triggers_recovery')}
                    required={false}>
                    <Controller
                      name="messages.triggers_recovery"
                      control={control}
                      render={({ field }) => <CustomSwitch {...field} disabled={isDisabled} />}
                    />
                  </Form.Item>
                </Col>

                <Col span={6}>
                  <Form.Item
                    label={t('Sound')}
                    {...getValidationStatus(errors, 'messages.sounds_recovery')}
                    required={false}>
                    <Controller
                      name="messages.sounds_recovery"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect
                          {...field}
                          options={SOUND_OPTIONS}
                          showSearch={false}
                          disabled={isDisabled}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={6}>
                  <Flex align="end" justify="start" gap="10px" style={{ height: '100%' }}>
                    <CustomButton
                      type="primary"
                      htmlType="button"
                      disabled={isDisabled}
                      onClick={() => handlePlay(watch(`messages.sounds_recovery`))}>
                      {t('Play')}
                    </CustomButton>
                    <CustomButton htmlType="button" disabled={isDisabled} onClick={handleStop}>
                      {t('Stop')}
                    </CustomButton>
                  </Flex>
                </Col>
              </Row>
            </Col>

            {/* Severity blocks 0 to 5 */}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <Col span={24} key={i}>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t(getSeverityLabel(i))}
                      {...getValidationStatus(errors, `messages.severities_${i}`)}
                      required={false}>
                      <Controller
                        name={`messages.severities_${i}`}
                        control={control}
                        render={({ field }) => <CustomSwitch {...field} disabled={isDisabled} />}
                      />
                    </Form.Item>
                  </Col>

                  <Col span={6}>
                    <Form.Item
                      label={t('Sound')}
                      {...getValidationStatus(errors, `messages.sounds_${i}`)}
                      required={false}>
                      <Controller
                        name={`messages.sounds_${i}`}
                        control={control}
                        render={({ field }) => (
                          <CustomSelect
                            {...field}
                            options={SOUND_OPTIONS}
                            showSearch={false}
                            disabled={isDisabled}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>

                  <Col span={6}>
                    <Flex align="end" justify="start" gap="10px" style={{ height: '100%' }}>
                      <CustomButton
                        type="primary"
                        htmlType="button"
                        disabled={isDisabled}
                        onClick={() => handlePlay(watch(`messages.sounds_${i}`))}>
                        {t('Play')}
                      </CustomButton>

                      <CustomButton htmlType="button" disabled={isDisabled} onClick={handleStop}>
                        {t('Stop')}
                      </CustomButton>
                    </Flex>
                  </Col>
                </Row>
              </Col>
            ))}

            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item
                    label={t('Show suppressed problems')}
                    {...getValidationStatus(errors, 'messages.show_suppressed')}
                    required={false}>
                    <Controller
                      name="messages.show_suppressed"
                      control={control}
                      render={({ field }) => <CustomSwitch {...field} disabled={isDisabled} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
          </Row>
        </Form.Item>
      </Col>
    </Row>
  );
};

// Qo‘shimcha: Severity nomlarini olish uchun funksiya
const getSeverityLabel = (index: number) => {

    const {t} = useTranslation();

  const labels = [t('Not classified'), t('Information'), t('Warning'), t('Average'), t('High'), t('Disaster')];
  return labels[index] || `Severity ${index}`;
};

export default MessagingForm;

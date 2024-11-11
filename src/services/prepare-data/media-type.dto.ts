import { MediaTypeFormInterface, MediaTypeInterface } from 'interfaces/api/media-type.interface';
import { get } from 'lodash';

interface MessageTemplate {
  eventsource: string;
  recovery: string;
  subject: string;
  message: string;
}

const typeConfig: Record<string, { eventsource: string; recovery: string }> = {
  '1': { eventsource: '0', recovery: '0' },
  '2': { eventsource: '0', recovery: '1' },
  '3': { eventsource: '0', recovery: '2' },
  '4': { eventsource: '4', recovery: '0' },
  '5': { eventsource: '4', recovery: '1' },
  '6': { eventsource: '4', recovery: '2' },
  '7': { eventsource: '1', recovery: '0' },
  '8': { eventsource: '2', recovery: '0' },
  '9': { eventsource: '3', recovery: '0' },
  '10': { eventsource: '3', recovery: '1' }
};

interface InputTemplate {
  eventsource: string;
  recovery: string;
  subject: string;
  message: string;
}

interface OutputTemplate {
  type: string;
  subject: string;
  message: string;
}

// `eventsource` va `recovery` qiymatlarini `type` bilan bog'laydigan obyekt.
const reverseTypeConfig: Record<string, string> = {
  '0-0': '1',
  '0-1': '2',
  '0-2': '3',
  '4-0': '4',
  '4-1': '5',
  '4-2': '6',
  '1-0': '7',
  '2-0': '8',
  '3-0': '9',
  '3-1': '10'
};

const convertTemplates = (inputTemplates: InputTemplate[]): OutputTemplate[] => {
  return inputTemplates.map(({ eventsource, recovery, subject, message }) => {
    const type = reverseTypeConfig[`${eventsource}-${recovery}`];
    return { type, subject, message };
  });
};

export function prepareMediaTypeDto(item: MediaTypeFormInterface) {
  const type = get(item, 'type');
  const name = get(item, 'name');
  const description = get(item, 'description');
  const status = get(item, 'status', false) === true ? '0' : '1';

  // type 0
  const smtp_server = get(item, 'smtp_server');
  const smtp_port = get(item, 'smtp_port');
  const smtp_helo = get(item, 'smtp_helo');
  const smtp_email = get(item, 'smtp_email');

  const smtp_security = get(item, 'smtp_security', '0');
  const smtp_verify_host = get(item, 'smtp_verify_host');
  const smtp_verify_peer = get(item, 'smtp_verify_peer');
  const smtp_authentication = get(item, 'smtp_authentication');
  const username = get(item, 'username');
  const passwd = get(item, 'passwd');
  const content_type = get(item, 'content_type');

  // type 1
  const gsm_modem = get(item, 'gsm_modem');

  // type 2
  const script = get(item, 'script');
  const exec_params = get(item, 'exec_params');

  // type 4
  const parameters = get(item, 'parameters');
  const timeout = get(item, 'timeout');

  const process_tags = get(item, 'process_tags', false) === true ? '1' : '0';
  const show_event_menu = get(item, 'show_event_menu', false) === true ? '1' : '0';
  const event_menu_url = get(item, 'event_menu_url');
  const event_menu_name = get(item, 'event_menu_name');

  const custom_maxsessions = get(item, 'custom_maxsessions');
  const maxsessions =
    get(item, 'maxsessions') === 'custom' ? custom_maxsessions : get(item, 'maxsessions');

  const maxattempts = get(item, 'maxattempts');
  const attempt_interval = get(item, 'attempt_interval');

  const message_templates: MessageTemplate[] = get(item, 'message_templates', []).map(
    ({ type, subject, message }: { type: string; subject: string; message: string }) => ({
      ...typeConfig[type],
      subject,
      message
    })
  );

  return {
    ...(name && { name }),
    ...(type && { type }),
    ...(description && { description }),
    ...(status && { status }),

    ...(type &&
      type === '0' && {
        ...(smtp_server && { smtp_server }),
        ...(smtp_port && { smtp_port }),
        ...(smtp_helo && { smtp_helo }),
        ...(smtp_email && { smtp_email }),

        ...(smtp_security && { smtp_security }),
        ...(smtp_security !== '0' && {
          smtp_verify_host: smtp_verify_host ? 1 : 0,
          smtp_verify_peer: smtp_verify_peer ? 1 : 0
        }),

        ...(smtp_authentication && { smtp_authentication }),
        ...(smtp_authentication !== '0' && {
          ...(username && { username }),
          ...(passwd && { passwd })
        }),
        ...(content_type && { content_type })
      }),
    ...(type &&
      type === '1' && {
        ...(script && { script }),
        ...(exec_params && { exec_params })
      }),
    ...(type &&
      type === '2' && {
        ...(gsm_modem && { gsm_modem })
      }),
    ...(type &&
      type === '4' && {
        ...(parameters && { parameters }),
        ...(script && { script }),
        ...(timeout && { timeout }),
        ...(process_tags && { process_tags }),

        ...(show_event_menu && { show_event_menu }),
        ...(show_event_menu === '1' && {
          ...(event_menu_url && { event_menu_url }),
          ...(event_menu_name && { event_menu_name })
        })
      }),

    ...(message_templates && { message_templates }),

    ...(maxsessions && { maxsessions }),
    ...(maxattempts && { maxattempts }),
    ...(attempt_interval && { attempt_interval })
  };
}

export function prepareMediaTypeForEditDto(item: MediaTypeInterface) {
  const status = get(item, 'status') === '0' ? true : false;

  const process_tags = get(item, 'process_tags') === '1' ? true : false;

  const show_event_menu = get(item, 'show_event_menu', false) === '1' ? true : false;

  const message_templates = convertTemplates(get(item, 'message_templates', []));

  const maxsessions = get(item, 'maxsessions');

  return {
    ...item,
    ...(status && { status }),

    ...(process_tags && { process_tags }),
    ...(show_event_menu && { show_event_menu }),

    ...(message_templates && { message_templates }),
    ...(maxsessions && (maxsessions !== '0' || maxsessions !== '1')
      ? { maxsessions: 'custom', custom_maxsessions: maxsessions }
      : { maxsessions })
  };
}

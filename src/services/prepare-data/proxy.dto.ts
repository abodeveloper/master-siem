import { ProxyFormInterface, ProxyInterface } from 'interfaces/api/proxy.interface';
import { get, isArray } from 'lodash';

export function prepareProxyDto(item: ProxyFormInterface) {
  const host = get(item, 'host');
  const proxy_address = get(item, 'proxy_address');
  const description = get(item, 'description');
  const status = get(item, 'status');
  const proxy_interface = get(item, 'interface');

  const tls_accept = get(item, 'tls_accept');
  const tls_connect = get(item, 'tls_connect');
  const tls_psk_identity = get(item, 'tls_psk_identity');
  const tls_psk = get(item, 'tls_psk');
  const tls_issuer = get(item, 'tls_issuer');
  const tls_subject = get(item, 'tls_subject');

  // `tls_accept` yoki `tls_connect` maydonlarini aniqlash
  const tls_field = status === '5' ? 'tls_accept' : status === '6' ? 'tls_connect' : null;

  // `tls_accept`ni bitmap sifatida, `tls_connect`ni esa oddiy qiymat sifatida qo'shish
  const tls_value =
    tls_field === 'tls_accept'
      ? isArray(tls_accept)
        ? tls_accept
            .reduce(
              (accumulator: number, currentValue: string) => accumulator + Number(currentValue),
              0
            )
            .toString()
        : '1'
      : tls_connect;

  // PSK maydonlarini qo'shish shartlari: agar `tls_accept` tanlangan bo'lsa, u holda `tls_accept` ichida '2' bo'lishini tekshirish;
  // agar `tls_connect` tanlangan bo'lsa, `tls_connect` to'g'ridan-to'g'ri `2` ga teng yoki yo'qligini tekshirish
  const includePskFields =
    tls_field === 'tls_accept'
      ? isArray(tls_accept) && tls_accept.includes('2')
      : tls_connect === '2';

  // Sertifikat maydonlarini qo'shish shartlari: agar `tls_accept` tanlangan bo'lsa, `tls_accept` ichida '4' bo'lishini tekshirish;
  // agar `tls_connect` tanlangan bo'lsa, `tls_connect` to'g'ridan-to'g'ri `4` ga teng yoki yo'qligini tekshirish
  const includeCertificateFields =
    tls_field === 'tls_accept'
      ? isArray(tls_accept) && tls_accept.includes('4')
      : tls_connect === '4';

  return {
    ...(host && { host }),
    ...(status && { status }),
    ...(proxy_address && { proxy_address }),
    ...(description && { description }),
    ...(proxy_interface &&
      status === '6' && {
        interface: {
          ip: get(proxy_interface, 'ip'),
          dns: get(proxy_interface, 'dns'),
          port: get(proxy_interface, 'port'),
          useip: get(proxy_interface, 'useip')
        }
      }),

    ...(tls_field && tls_value && { [tls_field]: tls_value }),

    // Qo'shimcha TLS PSK maydonlari
    ...(includePskFields && tls_psk_identity && { tls_psk_identity }),
    ...(includePskFields && tls_psk && { tls_psk }),

    // Qo'shimcha sertifikat maydonlari
    ...(includeCertificateFields && tls_issuer && { tls_issuer }),
    ...(includeCertificateFields && tls_subject && { tls_subject })
  };
}

export function prepareProxyForEditDto(item: ProxyInterface) {
  const host = get(item, 'host');

  return {
    ...(host && { host }),

    tls_connect: get(item, 'tls_connect', '1'),
    tls_accept:
      get(item, 'tls_accept', '') === '7'
        ? ['1', '2', '4']
        : get(item, 'tls_accept', '') === '3'
          ? ['1', '2']
          : get(item, 'tls_accept', '') === '5'
            ? ['1', '4']
            : get(item, 'tls_accept', '') === '6'
              ? ['2', '4']
              : get(item, 'tls_accept', '') === '1'
                ? ['1']
                : get(item, 'tls_accept', '') === '2'
                  ? ['2']
                  : get(item, 'tls_accept', '') === '4'
                    ? ['4']
                    : [],
    ...item
  };
}

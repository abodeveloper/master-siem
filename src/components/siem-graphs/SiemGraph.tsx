import React from 'react';

const SiemGraph = () => {
  const response = {
    jsonrpc: '2.0',
    result: [
      {
        graphid: '392',
        name: 'Zabbix server: Zabbix server performance',
        width: '900',
        height: '200',
        yaxismin: '0',
        yaxismax: '100',
        templateid: '0',
        show_work_period: '1',
        show_triggers: '1',
        graphtype: '0',
        show_legend: '1',
        show_3d: '0',
        percent_left: '0',
        percent_right: '0',
        ymin_type: '0',
        ymax_type: '0',
        ymin_itemid: '0',
        ymax_itemid: '0',
        flags: '0',
        uuid: '3d256a358da74f469700eea05173343a',
        gitems: [
          {
            gitemid: '223378',
            graphid: '392',
            itemid: '23251',
            drawtype: '0',
            sortorder: '1',
            color: 'F63100',
            yaxisside: '0',
            calc_fnc: '2',
            type: '0',
            item: {
              itemid: '23251',
              type: '5',
              snmp_oid: '',
              hostid: '10047',
              name: 'Zabbix server: Queue',
              key_: 'zabbix[queue]',
              delay: '1m',
              history: '7d',
              trends: '365d',
              status: '0',
              value_type: '3',
              trapper_hosts: '',
              units: '',
              formula: '',
              logtimefmt: '',
              templateid: '0',
              valuemapid: '0',
              params: '',
              ipmi_sensor: '',
              authtype: '0',
              username: '',
              password: '',
              publickey: '',
              privatekey: '',
              flags: '0',
              interfaceid: '0',
              description:
                'The number of monitored items in the queue, which are delayed at least by 6 seconds.',
              inventory_link: '0',
              lifetime: '30d',
              evaltype: '0',
              jmx_endpoint: '',
              master_itemid: '0',
              timeout: '3s',
              url: '',
              query_fields: [],
              posts: '',
              status_codes: '200',
              follow_redirects: '1',
              post_type: '0',
              http_proxy: '',
              headers: [],
              retrieve_mode: '0',
              request_method: '0',
              output_format: '0',
              ssl_cert_file: '',
              ssl_key_file: '',
              ssl_key_password: '',
              verify_peer: '0',
              verify_host: '0',
              allow_traps: '0',
              uuid: 'aaf58555c0774e848f51a351b6ae8462',
              state: '0',
              error: '',
              parameters: [],
              lastclock: '0',
              lastns: '0',
              lastvalue: '0',
              prevvalue: '0',
              historyData: [
                {
                  itemid: '23296',
                  clock: '1351090996',
                  value: '0.085',
                  ns: '563157632'
                },
                {
                  itemid: '23296',
                  clock: '1351090936',
                  value: '0.16',
                  ns: '549216402'
                }
              ]
            }
          }
        ]
      }
    ]
  };

  const data_template = {
    // graph ma'lumotlari to'liq
    gitems: [
      {
        //gitem ma'lumotlari to'liq 
        item: {
          //item ma'lumotlari to'liq ,
          historyData: [
            // history data ma'lumotlari to'liq
          ]
        }
      }
    ]
  };

  return <div>SiemGraph</div>;
};

export default SiemGraph;

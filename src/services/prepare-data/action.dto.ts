import { ActionFormInterface, ActionInterface } from 'interfaces/api/action.interface';
import { get } from 'lodash';

export function prepareActionDto(item: ActionFormInterface) {
  const eventsource = get(item, 'eventsource');
  const name = get(item, 'name');
  const esc_period = get(item, 'esc_period');
  const status = get(item, 'status') ? '0' : '1';
  const pause_suppressed = get(item, 'pause_suppressed') ? '1' : '0';
  const notify_if_canceled = get(item, 'notify_if_canceled') ? '1' : '0';

  const evaltype = get(item, 'evaltype', '0');
  const formula = get(item, 'formula');
  const conditions = get(item, 'conditions', []).map(({ formulaid, ...rest }) => rest);

  const operations = get(item, 'operations', []).map((operation: any) => {
    const operationtype = get(operation, 'operationtype');

    switch (Number(operationtype)) {
      case 0:
        const esc_step_from = get(operation, 'esc_step_from');
        const esc_step_to = get(operation, 'esc_step_to');
        const esc_period = get(operation, 'esc_period');

        const opmessage_grp = get(operation, 'opmessage_grp', []).map((id: string) => {
          return {
            usrgrpid: id
          };
        });

        const opmessage_usr = get(operation, 'opmessage_usr', []).map((id: string) => {
          return {
            userid: id
          };
        });

        const mediatypeid = get(operation, 'mediatypeid');
        const default_msg = get(operation, 'default_msg') == true ? '0' : '1';
        const subject = get(operation, 'subject');
        const message = get(operation, 'message');

        return {
          ...(operationtype && { operationtype }),
          ...(esc_step_from && { esc_step_from }),
          ...(esc_step_to && { esc_step_to }),
          ...(esc_period && { esc_period }),
          ...(opmessage_grp && { opmessage_grp }),
          ...(opmessage_usr && { opmessage_usr }),
          opmessage: {
            ...(mediatypeid && { mediatypeid }),
            ...(default_msg && { default_msg }),
            ...(default_msg == '0' && { subject, message })
          }
        };
      case 4:
      case 5:
        const opgroup = get(operation, 'opgroup', []).map((id: string) => {
          return {
            groupid: id
          };
        });
        return {
          ...(operationtype && { operationtype }),
          ...(opgroup && { opgroup })
        };
      case 6:
      case 7:
        const optemplate = get(operation, 'optemplate', []).map((id: string) => {
          return {
            templateid: id
          };
        });
        return {
          ...(operationtype && { operationtype }),
          ...(optemplate && { optemplate })
        };
      case 2:
      case 3:
      case 8:
      case 9:
        return {
          ...(operationtype && { operationtype })
        };
      case 10:
        const opinventory = get(operation, 'opinventory');
        return {
          ...(operationtype && { operationtype }),
          ...(opinventory && {
            opinventory: {
              inventory_mode: opinventory
            }
          })
        };
    }
  });

  const recovery_operations = get(item, 'recovery_operations', []).map((operation: any) => {
    const operationtype = get(operation, 'operationtype');

    const default_msg = get(operation, 'default_msg') == true ? '0' : '1';
    const subject = get(operation, 'subject');
    const message = get(operation, 'message');

    switch (Number(operationtype)) {
      case 0:
        const opmessage_grp = get(operation, 'opmessage_grp', []).map((id: string) => {
          return {
            usrgrpid: id
          };
        });

        const opmessage_usr = get(operation, 'opmessage_usr', []).map((id: string) => {
          return {
            userid: id
          };
        });

        const mediatypeid = get(operation, 'mediatypeid');

        return {
          ...(operationtype && { operationtype }),
          ...(opmessage_grp && { opmessage_grp }),
          ...(opmessage_usr && { opmessage_usr }),
          opmessage: {
            ...(mediatypeid && { mediatypeid }),
            ...(default_msg && { default_msg }),
            ...(default_msg == '0' && { subject, message })
          }
        };
      case 11:
        return {
          ...(operationtype && { operationtype }),
          opmessage: {
            ...(default_msg && { default_msg }),
            ...(default_msg == '0' && { subject, message })
          }
        };
    }
  });

  const update_operations = get(item, 'update_operations', []).map((operation: any) => {
    const operationtype = get(operation, 'operationtype');

    const default_msg = get(operation, 'default_msg') == true ? '0' : '1';
    const subject = get(operation, 'subject');
    const message = get(operation, 'message');

    switch (Number(operationtype)) {
      case 0:
        const opmessage_grp = get(operation, 'opmessage_grp', []).map((id: string) => {
          return {
            usrgrpid: id
          };
        });

        const opmessage_usr = get(operation, 'opmessage_usr', []).map((id: string) => {
          return {
            userid: id
          };
        });

        const mediatypeid = get(operation, 'mediatypeid');

        return {
          ...(operationtype && { operationtype }),
          ...(opmessage_grp && { opmessage_grp }),
          ...(opmessage_usr && { opmessage_usr }),
          opmessage: {
            ...(mediatypeid && { mediatypeid }),
            ...(default_msg && { default_msg }),
            ...(default_msg == '0' && { subject, message })
          }
        };
      case 11:
        return {
          ...(operationtype && { operationtype }),
          opmessage: {
            ...(default_msg && { default_msg }),
            ...(default_msg == '0' && { subject, message })
          }
        };
    }
  });

  return {
    ...(eventsource && {
      eventsource,
      ...(name && { name }),
      ...(status && { status }),
      filter: {
        ...(evaltype && { evaltype }),
        ...(conditions && { conditions }),
        ...(evaltype == '3' && { formula }) // formula bo‘sh bo‘lsa, avtomatik yaratilganidan foydalanish
      },
      ...(eventsource == '0' && {
        ...(esc_period && { esc_period }),
        ...(operations && { operations }),
        ...(recovery_operations && { recovery_operations }),
        ...(update_operations && { update_operations }),
        ...(pause_suppressed && { pause_suppressed }),
        ...(notify_if_canceled && { notify_if_canceled })
      }),
      ...(eventsource == '1' && {
        ...(operations && { operations })
      }),
      ...(eventsource == '2' && {
        ...(operations && { operations })
      }),
      ...(eventsource == '3' && {
        ...(esc_period && { esc_period }),
        ...(operations && { operations }),
        ...(recovery_operations && { recovery_operations })
      })
    })
  };
}

export function prepareActionForEditDto(item: ActionInterface) {
  const name = get(item, 'name');
  const esc_period = get(item, 'esc_period');
  const status = get(item, 'status') == '0' ? true : false;
  const pause_suppressed = get(item, 'pause_suppressed') == 1 ? true : false;
  const notify_if_canceled = get(item, 'notify_if_canceled') == 1 ? true : false;

  const evaltype = get(item, 'filter.evaltype', '0');
  const formula = get(item, 'filter.formula');

  const conditions = get(item, 'filter.conditions', []).map((item: any) => {
    const conditiontype = get(item, 'conditiontype');

    switch (conditiontype) {
      case '26':
        return {
          conditiontype,
          formulaid: get(item, 'formulaid'),
          operator: get(item, 'operator'),
          value: get(item, 'value'),
          value2: get(item, 'value2')
        };
      default:
        return {
          conditiontype,
          formulaid: get(item, 'formulaid'),
          operator: get(item, 'operator'),
          value: get(item, 'value')
        };
    }
  }).reverse();

  const operations = get(item, 'operations', []).map((operation: any) => {
    const operationtype = get(operation, 'operationtype');

    switch (Number(operationtype)) {
      case 0:
        const esc_step_from = get(operation, 'esc_step_from');
        const esc_step_to = get(operation, 'esc_step_to');
        const esc_period = get(operation, 'esc_period');

        const opmessage_grp = get(operation, 'opmessage_grp', []).map((item: object) => {
          return get(item, 'usrgrpid');
        });

        const opmessage_usr = get(operation, 'opmessage_usr', []).map((item: object) => {
          return get(item, 'userid');
        });

        const mediatypeid = get(operation, 'opmessage.mediatypeid');
        const default_msg = get(operation, 'opmessage.default_msg') == '0' ? true : false;
        const subject = get(operation, 'opmessage.subject');
        const message = get(operation, 'opmessage.message');

        return {
          ...(operationtype && { operationtype }),
          ...(esc_step_from && { esc_step_from }),
          ...(esc_step_to && { esc_step_to }),
          ...(esc_period && { esc_period }),
          ...(opmessage_grp && { opmessage_grp }),
          ...(opmessage_usr && { opmessage_usr }),
          ...(mediatypeid && { mediatypeid }),
          ...(default_msg && { default_msg }),
          ...(subject && { subject }),
          ...(message && { message })
        };
      case 4:
      case 5:
        const opgroup = get(operation, 'opgroup', []).map((item: object) => {
          return get(item, 'groupid');
        });
        return {
          ...(operationtype && { operationtype }),
          ...(opgroup && { opgroup })
        };
      case 6:
      case 7:
        const optemplate = get(operation, 'optemplate', []).map((item: object) => {
          return get(item, 'templateid');
        });
        return {
          ...(operationtype && { operationtype }),
          ...(optemplate && { optemplate })
        };
      case 2:
      case 3:
      case 8:
      case 9:
        return {
          ...(operationtype && { operationtype })
        };
      case 10:
        const opinventory = get(operation, 'opinventory.inventory_mode');
        return {
          ...(operationtype && { operationtype }),
          ...(opinventory && { opinventory })
        };
    }
  });

  const recovery_operations = get(item, 'recovery_operations', []).map((operation: any) => {
    const operationtype = get(operation, 'operationtype');

    const opmessage_grp = get(operation, 'opmessage_grp', []).map((item: object) => {
      return get(item, 'usrgrpid');
    });

    const opmessage_usr = get(operation, 'opmessage_usr', []).map((item: object) => {
      return get(item, 'userid');
    });

    const mediatypeid = get(operation, 'opmessage.mediatypeid');
    const default_msg = get(operation, 'opmessage.default_msg') == '0' ? true : false;
    const subject = get(operation, 'opmessage.subject');
    const message = get(operation, 'opmessage.message');

    switch (Number(operationtype)) {
      case 0:
        return {
          ...(operationtype && { operationtype }),
          ...(opmessage_grp && { opmessage_grp }),
          ...(opmessage_usr && { opmessage_usr }),
          ...(mediatypeid && { mediatypeid }),
          ...(default_msg && { default_msg }),
          ...(subject && { subject }),
          ...(message && { message })
        };
      case 11:
        return {
          ...(operationtype && { operationtype }),
          ...(default_msg && { default_msg }),
          ...(subject && { subject }),
          ...(message && { message })
        };
    }
  });

  const update_operations = get(item, 'update_operations', []).map((operation: any) => {
    const operationtype = get(operation, 'operationtype');

    const opmessage_grp = get(operation, 'opmessage_grp', []).map((item: object) => {
      return get(item, 'usrgrpid');
    });

    const opmessage_usr = get(operation, 'opmessage_usr', []).map((item: object) => {
      return get(item, 'userid');
    });

    const mediatypeid = get(operation, 'opmessage.mediatypeid');
    const default_msg = get(operation, 'opmessage.default_msg') == '0' ? true : false;
    const subject = get(operation, 'opmessage.subject');
    const message = get(operation, 'opmessage.message');

    switch (Number(operationtype)) {
      case 0:
        return {
          ...(operationtype && { operationtype }),
          ...(opmessage_grp && { opmessage_grp }),
          ...(opmessage_usr && { opmessage_usr }),
          ...(mediatypeid && { mediatypeid }),
          ...(default_msg && { default_msg }),
          ...(subject && { subject }),
          ...(message && { message })
        };
      case 11:
        return {
          ...(operationtype && { operationtype }),
          ...(default_msg && { default_msg }),
          ...(subject && { subject }),
          ...(message && { message })
        };
    }
  });

  return {
    ...(name && { name }),
    ...{ status },
    ...(esc_period && { esc_period }),
    ...{ pause_suppressed },
    ...{ notify_if_canceled },

    ...(evaltype && { evaltype }),
    ...(formula && { formula }),
    ...(conditions && { conditions }),
    ...(operations && { operations }),
    ...(recovery_operations && { recovery_operations }),
    ...(update_operations && { update_operations })
  };
}

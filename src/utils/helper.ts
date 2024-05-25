import { get, set } from 'lodash';

const paramsStrToObj = (paramsStr: string = '') => {
  const params = {};
  paramsStr = paramsStr.slice(1);
  const paramsArr = paramsStr.split('&');
  paramsArr.forEach((item) => {
    const [key, value] = item.split('=');
    if (get(params, key)) {
      let values: any[] = [];
      if (get(params, key) instanceof Array) {
        values.concat(get(params, key));
      } else {
        values = [get(params, key)];
      }
      values.push(value);
      set(params, key, values);
    } else {
      set(params, key, value);
    }
  });
  return params;
};

export { paramsStrToObj, getValueOrNull };

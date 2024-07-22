import axios from 'axios';
import { get, isEmpty, isEqual } from 'lodash';
import toast from 'services/notification/toast';
import conf from 'utils/config';
import { ErrorResponseMessagesEnum } from '../enums/error-response-codes.enum';
import { RequestInterface } from '../interfaces/common/request.interface';
import { ResponseInterface } from '../interfaces/common/response.interface';
import { AuthMethods } from './Methods';

const noneAuthMethods: string[] = [AuthMethods.login, AuthMethods.checkAuthentication];

const req = axios.create({
  baseURL: conf.API_ROOT,
  params: {}
});

req.interceptors.request.use(
  (config) => {
    let accessToken = '';

    const authStore = localStorage.getItem('authStore');
    if (authStore) {
      accessToken = get(JSON.parse(authStore), 'state.accessToken', '');
    }

    if (!noneAuthMethods.includes(get(config, 'data.method'))) {
      config = {
        ...config,
        data: {
          ...get(config, 'data', {}),
          auth: accessToken
        }
      };
    }
    return config;
  },
  (error) => {
    console.log(error);
  }
);

req.interceptors.response.use(
  (response) => {
    const error = get(response, 'data.error');
    if (!isEmpty(error)) {
      toast.setMessage(get(error, 'message')).setDesc(get(error, 'data')).error();
    }
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);

const createBody = (method: string, params: {}): RequestInterface => {
  return {
    jsonrpc: '2.0',
    method,
    params,
    auth: null,
    id: 1
  };
};

const request = {
  post: (method: string, params = {}, options = {}): Promise<ResponseInterface> => {
    const body = createBody(method, params);
    return new Promise((resolve, reject) => {
      req.post('', body, options).then((res) => {
        const error = get(res, 'data.error');
        const result = get(res, 'data.result');
        if (!isEmpty(error)) {
          if (isEqual(ErrorResponseMessagesEnum.relogin, get(error, 'data'))) {
            localStorage.removeItem('authStore'); // Tokenni localStorage dan ham o'chiramiz
            localStorage.removeItem('userStore'); // User ma'lumotlarini ham o'chiramiz
            window.location.reload();
          }
          reject(error);
        } else {
          resolve(result);
        }
      });
    });
  }
};

export { request };

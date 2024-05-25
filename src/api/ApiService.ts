import { request } from './request';
import { AuthMethods } from './Methods';

class ApiService {
  static Login = (data: {}): any => {
    return request.post(AuthMethods.login, { ...data });
  };

  static GetMe = (token: string) => {
    return request.post(AuthMethods.checkAuthentication, { sessionid: token });
  };

  static AnyRequest = (method: string, params: object) => {
    return request.post(method, { ...params });
  };
}

export default ApiService;

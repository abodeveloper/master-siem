import { AuthMethods, SettingsMethods } from './Methods';
import { request } from './request';

class ApiService {
  static Login = (data: {}): any => {
    return request.post(AuthMethods.login, { ...data });
  };

  static Logout = (): any => {
    return request.post(AuthMethods.logout, {});
  };

  static GetMe = (token: string) => {
    return request.post(AuthMethods.checkAuthentication, { sessionid: token });
  };

  static GetSettings = () => {
    return request.post(SettingsMethods.settingsGet, { output: 'extend' });
  };

  static GetUserSettings = () => {
    return request.post('userprofile.edit', { output: 'extend' });
  };

  static AnyRequest = (method: string, params: object | []) => {
    return request.post(method, params);
  };
}

export default ApiService;

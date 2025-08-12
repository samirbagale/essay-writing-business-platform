import { AUTH_CONFIG } from './config';
import TokenPersistor from './persistor';

const { auth_token_response_formatter, refresh_token_response_formatter } =
  AUTH_CONFIG;

const Authenticator = (function () {
  function persistTokens(data) {
    TokenPersistor.write('access_token', data.access_token);
    TokenPersistor.write('refresh_token', data.refresh_token);
    TokenPersistor.write('user', data.user);
    TokenPersistor.write('auth_response', data.auth_response);
    // localStorage.setItem('workspaceId', data.workspace?.id);
  }

  function isAuthenticated() {
    return Boolean(TokenPersistor.read('access_token'));
  }

  function getTokens() {
    return {
      access_token: TokenPersistor.read('access_token'),
      refresh_token: TokenPersistor.read('refresh_token'),
    };
  }
  function getUser() {
    const user = TokenPersistor.read('user');
    //TODO: can be retuend as whole user object
    return {
      email: user?.email,
      role: user?.role?.toLowerCase(),
      name: user?.name,
      id: user?.id,
    };
  }

  function login(data) {
    persistTokens(auth_token_response_formatter(data));
  }

  function logout(forced = false) {
    TokenPersistor.purge();
    // localStorage.removeItem('hasGroups');
    // localStorage.removeItem('workspaceID');
    // localStorage.removeItem('workspace');
    // localStorage.clear();
  }

  return {
    persistTokens,
    isAuthenticated,
    getTokens,
    getUser,
    login,
    logout,
  };
})();

export default Authenticator;

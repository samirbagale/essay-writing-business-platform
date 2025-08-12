import {
  login as loginAction,
  logout as logoutAction,
} from '@/app/slices/authSlice';
import { store } from '@/app/store';
import axios from 'axios';
import Router from 'next/router';
import { NETWORK_CONFIG } from './config';
import TokenPersistor from './persistor';

const handleLogout = () => {
  try {
    const { dispatch } = store;
    dispatch(logoutAction());
    if (!Router.pathname.includes('register')) {
      window.location.href = '/auth/sign-in';
    }
  } catch (e) {
    console.log(e);
  }
};

const handleTokenUpdate = (result) => {
  const { dispatch } = store;
  dispatch(loginAction(result));
};

let { response_formatter } = NETWORK_CONFIG;

let request_maker = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BASE_URL,
  timeout: 300000,
  transformResponse: [
    function (res) {
      if (typeof response_formatter == 'function') {
        return response_formatter(res);
      }
      return res;
    },
  ],
});

request_maker.interceptors.request.use(
  (config) => {
    const token = TokenPersistor.read('access_token');
    if (token) {
      config.headers['Authorization'] = 'Bearer ' + token;
    }
    config.headers['Accept'] = 'application/json';
    config.headers['ngrok-skip-browser-warning'] = true;
    return config;
  },
  (error) => {
    Promise.reject(error);
  }
);

request_maker.interceptors.response.use(
  (response) => {
    return response;
  },
  function (error) {
    try {
      const originalRequest = error.config;
      if (
        error.response.status === 401 ||
        error.response.status === 422 ||
        // error.response.status == 403 ||
        originalRequest.url === '/logout'
      ) {
        handleLogout();
        return Promise.reject(error);
      }

      return Promise.reject(error);
    } catch (e) {
      // return Promise.reject(error);
    }
  }
);

const successFormat = (response = {}) => ({
  data: response.data,
  meta: response.meta,
  raw: response.raw,
});

const errorFormat = (errors = {}) => ({
  error_message: errors.message,
  validation_errors: errors.raw,
});

export { errorFormat, request_maker, successFormat };

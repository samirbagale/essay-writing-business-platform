import { errorFormat, request_maker, successFormat } from './networkDomain';

const axiosBaseQuery = () => {
  return async (arg, { signal, getState }) => {
    let {
      url,
      method = 'GET',
      body,
      params,
    } = typeof arg == 'string' ? { url: arg } : arg;
    try {
      const { data } = await request_maker({ url, method, data: body, params });
      return { data: successFormat(data) };
    } catch (err) {
      return {
        error: errorFormat(err.response?.data),
      };
    }
  };
};

export default axiosBaseQuery;

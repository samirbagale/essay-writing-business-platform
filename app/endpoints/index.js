import axiosBaseQuery from '@/lib/domain/axiosBaseQuery';
import { createApi } from '@reduxjs/toolkit/query/react';

const essayWritingBusinessApi = createApi({
  reducerPath: 'essayWritingBusinessApi',
  baseQuery: axiosBaseQuery(),
  endpoints: () => ({}),
});

export default essayWritingBusinessApi;

import essayWritingBusinessApi from '..';
const authApi = essayWritingBusinessApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation({
      query: ({ data }) => ({
        url: `/auth/user`,
        method: 'POST',
        body: data,
      }),
    }),
    profile: build.query({
      query: () => `/users/profile/`,
    }),
    refreshToken: build.mutation({
      query: ({ data }) => ({
        url: `/token/refresh/`,
        method: 'POST',
        body: data,
      }),
    }),
    logout: build.mutation({
      query: ({ data }) => ({
        url: `/users/logout`,
        method: 'POST',
        body: data,
      }),
    }),
    register: build.mutation({
      query: ({ data }) => ({
        url: `/users`,
        method: 'POST',
        body: data,
      }),
    }),
    registerVerify: build.mutation({
      query: ({ data }) => ({
        url: `/users/verify`,
        method: 'POST',
        body: data,
      }),
    }),
    verifyLink: build.query({
      query: ({ params }) => ({
        url: `/users/verify-link`,
        params,
      }),
    }),
    forgetPassword: build.mutation({
      query: ({ data }) => ({
        url: `/users/forget-password`,
        method: 'POST',
        body: data,
      }),
    }),
    resetPassword: build.mutation({
      query: ({ data }) => ({
        url: `/users/reset-password`,
        method: 'POST',
        body: data,
      }),
    }),
    sendUserVerificationEmail: build.mutation({
      query: ({ data }) => ({
        url: `/users/send-verification-email`,
        method: 'POST',
        body: data,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRefreshTokenMutation,
  useLogoutMutation,
  useProfileQuery,
  useRegisterMutation,
  useRegisterVerifyMutation,
  useVerifyLinkQuery,
  useForgetPasswordMutation,
  useResetPasswordMutation,
  useSendUserVerificationEmailMutation,
} = authApi;

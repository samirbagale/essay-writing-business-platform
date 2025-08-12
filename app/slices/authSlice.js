import Authenticator from '@/lib/domain/authenticator';
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: Authenticator.isAuthenticated(),
  user: Authenticator.getUser(),
  isLoading: false,
};
export const sliceKey = 'auth';

export const authSlice = createSlice({
  name: sliceKey,
  initialState,
  reducers: {
    login: (state, { payload }) => {
      try {
        Authenticator.login(payload);
        state.isAuthenticated = Authenticator.isAuthenticated();
        state.user = Authenticator.getUser();
      } catch (e) {
        console.log(e);
      }
    },
    logout: (state) => {
      try {
        Authenticator.logout();
        state.isAuthenticated = Authenticator.isAuthenticated();
        state.user = Authenticator.getUser();
      } catch (e) {
        console.log(e);
      }
    },

    setLoading: (state, { payload }) => {
      try {
        state.isLoading = payload;
      } catch (e) {
        console.log(e);
      }
    },
  },
});

export const { login, logout, setLoading } = authSlice.actions;

export default authSlice.reducer;

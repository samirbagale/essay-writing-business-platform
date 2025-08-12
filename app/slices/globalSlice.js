import { createSlice } from '@reduxjs/toolkit';
const initialState = {
  isGlobalLoading: false,
  globalError: false,
  profile: {},
  myPlan: null,
  refetchApiKey: '',
};
export const sliceKey = 'global';

export const globalSlice = createSlice({
  name: sliceKey,
  initialState,
  reducers: {
    loadProfile: (state, { payload }) => {
      try {
        state.profile = payload;
      } catch (e) {
        console.log(e);
      }
    },
    setGlobalLoading: (state, { payload }) => {
      try {
        state.isGlobalLoading = payload;
      } catch (e) {
        console.log(e);
      }
    },
    setGlobalError: (state, { payload }) => {
      try {
        state.globalError = payload;
      } catch (e) {
        console.log(e);
      }
    },
    setGlobalRefetchApiKey: (state, { payload }) => {
      try {
        state.refetchApiKey = payload;
      } catch (e) {
        console.log(e);
      }
    },
    loadMyPlan: (state, { payload }) => {
      try {
        state.myPlan = payload;
      } catch (e) {
        console.log(e);
      }
    },
  },
});

export const {
  loadProfile,
  loadCountries,
  loadCurrencies,
  loadMyPlan,
  loadSupportedPayouts,
  loadUserAccounts,
  setGlobalLoading,
  setGlobalError,
  setGlobalRefetchApiKey,
} = globalSlice.actions;

export default globalSlice.reducer;

import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import essayWritingBusinessApi from '../app/endpoints';
import activePageReducer, {
  sliceKey as activePageKey,
} from '../app/slices/activePageSlice';
import activeSubMenuReducer, {
  sliceKey as activeSubMenuKey,
} from '../app/slices/activeSubMenuSlice';
import authReducer, { sliceKey as authKey } from '../app/slices/authSlice';
import backNavigationReducer, {
  sliceKey as backNavigationKey,
} from '../app/slices/backNavigationSlice';
import globalReducer, {
  sliceKey as globalKey,
} from '../app/slices/globalSlice';

export const store = configureStore({
  reducer: {
    [authKey]: authReducer,
    [globalKey]: globalReducer,
    [activePageKey]: activePageReducer,
    [activeSubMenuKey]: activeSubMenuReducer,
    [essayWritingBusinessApi.reducerPath]: essayWritingBusinessApi.reducer,
    [backNavigationKey]: backNavigationReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(essayWritingBusinessApi.middleware),
});

setupListeners(store.dispatch);

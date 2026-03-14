import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './modules/counter';
export type RootState = ReturnType<typeof store.getState>;
export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});
export default store;

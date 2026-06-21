import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  isAuth: boolean;
}

const initialState: AuthState = {
  isAuth: localStorage.getItem('isAuth') === 'true',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(state) {
      state.isAuth = true;
      localStorage.setItem('isAuth', 'true');
    },
    logout(state) {
      state.isAuth = false;
      localStorage.removeItem('isAuth');
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;

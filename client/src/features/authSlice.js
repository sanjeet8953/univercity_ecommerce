import { createSlice } from "@reduxjs/toolkit";
const token = localStorage.getItem("token");
const role = localStorage.getItem("role");
const initialState = {
  token: null,
  id: null,
  role: role,
  firstName: null,
  lastName: null,
  profilePic: null,
  isLoggedIn: !!token,
};
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      debugger;
      const userData = action.payload.user;
      state.token = action.payload.token;
      state.id = userData.id;
      state.role = userData.role;
      state.firstName = userData.firstName;
      state.lastName = userData.lastName;
      state.profilePic = userData.profilePic;
      state.isLoggedIn = true;
    },
    logout: (state) => {
      state.token = null;
      state.id = null;
      state.role = null;
      state.firstName = null;
      state.lastName = null;
      state.profilePic = null;
      state.isLoggedIn = false;
    },
  },
});
export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;

import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PortalRole, UserProfile } from "../lib/profile-types";

type UserState = {
  portal: PortalRole;
  profile: UserProfile | null;
};

const initialState: UserState = {
  portal: "client",
  profile: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setPortal(state, action: PayloadAction<PortalRole>) {
      state.portal = action.payload;
    },
    setProfile(state, action: PayloadAction<UserProfile | null>) {
      state.profile = action.payload;
    },
  },
});

export const { setPortal, setProfile } = userSlice.actions;
export default userSlice.reducer;

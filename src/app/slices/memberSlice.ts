import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Member } from "../../lib/types/member";

// Demo login: parol yo'q, faqat nik / no password, nickname only.
// Keyin backend kelganda shu yer API bilan almashtiriladi / replaced by the API later.

interface MemberState {
  member: Member | null;
}

const initialState: MemberState = { member: null };

const memberSlice = createSlice({
  name: "member",
  initialState,
  reducers: {
    login(state, action: PayloadAction<string>) {
      state.member = { nick: action.payload, phone: "", address: "", desc: "", image: null };
    },
    updateMember(state, action: PayloadAction<Partial<Member>>) {
      if (state.member) state.member = { ...state.member, ...action.payload };
    },
    logout(state) {
      state.member = null;
    },
  },
});

export const { login, updateMember, logout } = memberSlice.actions;
export default memberSlice.reducer;

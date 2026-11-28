
import { createSlice } from "@reduxjs/toolkit";

interface UIState {
  isMobileMenuOpen: boolean;
}

const initialState: UIState = {
  isMobileMenuOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openMobileMenu(state) {
      state.isMobileMenuOpen = true;
    },

    closeMobileMenu(state) {
      state.isMobileMenuOpen = false;
    },

    toggleMobileMenu(state) {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
  },
});

export const {
  openMobileMenu,
  closeMobileMenu,
  toggleMobileMenu,
} = uiSlice.actions;

export default uiSlice.reducer;

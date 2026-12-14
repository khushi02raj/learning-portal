import type { RootState } from '../store'

export const getAuthState = (state: RootState) => state.auth

export const getUserDetails = (state: RootState) => state.auth.userDetails

export const getIsLoggedIn = (state: RootState) => state.auth.isLoggedIn

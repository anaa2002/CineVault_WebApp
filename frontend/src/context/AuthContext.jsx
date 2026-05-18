import { createContext, useContext, useEffect, useState } from "react";
import {
  deleteAccount,
  getCurrentUser,
  loginUser,
  logoutUser,
  signupUser,
} from "../api/authApi";

/*
    AuthContext = the channel / box
    Provider = the thing that fills the box
    value = the actual auth data/functions
    useAuth() = the hook that reads from the box 
*/

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  async function checkAuth() {
    try {
      const response = await getCurrentUser();
      setUser(response.data.data.user);
    } catch (error) {
      setUser(null);
    } finally {
      setIsCheckingAuth(false);
    }
  }

  async function signup(formData) {
    const response = await signupUser(formData);
    setUser(response.data.data.user);
    return response;
  }

  async function login(formData) {
    const response = await loginUser(formData);
    setUser(response.data.data.user); // !!!
    return response;
  }

  async function logout() {
    await logoutUser();
    setUser(null);
  }

  async function deleteProfile() {
    await deleteAccount();
    setUser(null);
  }

  useEffect(() => {
    checkAuth();
  }, []);

  const value = {
    user,
    isCheckingAuth,
    signup,
    login,
    logout,
    checkAuth,
    deleteProfile,
  };

  // for all components inside this Provider, AuthContext's value is now this object.
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }

  return context;
}

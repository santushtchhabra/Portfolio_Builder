import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, reload } from "firebase/auth";
import { auth } from "../firebase/config";
import {
  loginWithEmail,
  signInWithGoogle,
  signupWithEmail,
  logout,
  resetPassword,
  sendOtpToEmail,
  verifyOtp,
  resendVerification,
} from "../firebase/auth";
const AuthContext = createContext(void 0);
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return unsub;
  }, []);
  const refreshUser = async () => {
    if (auth.currentUser) {
      await reload(auth.currentUser);
      setUser({ ...auth.currentUser });
    }
  };
  const signup = async (email, password, name) => {
    return signupWithEmail(email, password, name);
  };
  const login = async (email, password) => {
    await loginWithEmail(email, password);
  };
  const loginGoogle = async () => {
    return signInWithGoogle();
  };
  const value = {
    user,
    loading,
    signup,
    login,
    loginGoogle,
    logout,
    reset: resetPassword,
    sendOtp: sendOtpToEmail,
    verifyOtpCode: verifyOtp,
    refreshUser,
    resendVerif: resendVerification,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
};
export { AuthProvider, useAuth };

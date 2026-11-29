import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider, db } from "./config";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
const generateOtp = () => {
  return Math.floor(1e5 + Math.random() * 9e5).toString();
};
const sendOtpToEmail = async (email) => {
  const otp = generateOtp();
  const expiresAt = Date.now() + 10 * 60 * 1e3;
  await setDoc(doc(db, "otps", email), {
    otp,
    expiresAt,
  });
  console.log(`[DEMO] OTP for ${email}: ${otp}`);
  return otp;
};
const verifyOtp = async (email, code) => {
  const ref = doc(db, "otps", email);
  const snap = await getDoc(ref);
  if (!snap.exists()) return false;
  const data = snap.data();
  if (data.expiresAt < Date.now()) return false;
  return data.otp === code;
};
const signupWithEmail = async (email, password, displayName) => {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(cred.user, { displayName });
  await sendEmailVerification(cred.user);
  await setDoc(doc(db, "users", cred.user.uid), {
    uid: cred.user.uid,
    email,
    displayName,
    createdAt: serverTimestamp(),
    emailVerified: false,
  });
  return cred.user;
};
const loginWithEmail = async (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};
const signInWithGoogle = async () => {
  const cred = await signInWithPopup(auth, googleProvider);
  const ref = doc(db, "users", cred.user.uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    await setDoc(ref, {
      uid: cred.user.uid,
      email: cred.user.email,
      displayName: cred.user.displayName,
      photoURL: cred.user.photoURL,
      createdAt: serverTimestamp(),
      emailVerified: true,
    });
  }
  return cred.user;
};
const logout = async () => {
  return signOut(auth);
};
const resetPassword = async (email) => {
  return sendPasswordResetEmail(auth, email);
};
const resendVerification = async () => {
  if (auth.currentUser) {
    return sendEmailVerification(auth.currentUser);
  }
};
export {
  loginWithEmail,
  logout,
  resendVerification,
  resetPassword,
  sendOtpToEmail,
  signInWithGoogle,
  signupWithEmail,
  verifyOtp,
};

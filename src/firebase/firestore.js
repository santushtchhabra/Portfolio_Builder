import { doc, setDoc, getDoc, updateDoc, deleteDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./config";
const savePortfolio = async (portfolio) => {
  if (!portfolio.uid || !portfolio.username) {
    throw new Error("Portfolio must have uid and username");
  }
  const ref = doc(db, "portfolios", portfolio.username);
  await setDoc(ref, {
    ...portfolio,
    updatedAt: serverTimestamp(),
  });
  await setDoc(
    doc(db, "users", portfolio.uid),
    {
      username: portfolio.username,
      templateId: portfolio.templateId,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
};
const getPortfolioByUsername = async (username) => {
  const ref = doc(db, "portfolios", username);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return snap.data();
};
const getUserPortfolio = async (uid) => {
  const userRef = doc(db, "users", uid);
  const userSnap = await getDoc(userRef);
  if (!userSnap.exists()) return null;
  const userData = userSnap.data();
  if (!userData.username) return null;
  return getPortfolioByUsername(userData.username);
};
const isUsernameAvailable = async (username) => {
  const ref = doc(db, "portfolios", username);
  const snap = await getDoc(ref);
  return !snap.exists();
};
const deletePortfolio = async (username, uid) => {
  await deleteDoc(doc(db, "portfolios", username));
  await updateDoc(doc(db, "users", uid), {
    username: null,
    templateId: null,
  });
};
export {
  deletePortfolio,
  getPortfolioByUsername,
  getUserPortfolio,
  isUsernameAvailable,
  savePortfolio,
};

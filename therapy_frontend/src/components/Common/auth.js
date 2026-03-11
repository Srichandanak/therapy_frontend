// import { auth } from "./firebase";
// import { 
//   createUserWithEmailAndPassword, 
//   signInWithEmailAndPassword, 
//   signOut 
// } from "firebase/auth";

// // 🟢 Register User
// export async function register(email, password) {
//   try {
//     const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//     return userCredential.user;
//   } catch (error) {
//     console.error("Registration Error:", error.message);
//     throw error;
//   }
// }

// // 🔵 Login User
// export async function login(email, password) {
//   try {
//     const userCredential = await signInWithEmailAndPassword(auth, email, password);
//     return userCredential.user;
//   } catch (error) {
//     console.error("Login Error:", error.message);
//     throw error;
//   }
// }

// // 🔹 Get Firebase ID Token (To Send to Flask)
// export async function getFirebaseToken() {
//   const user = auth.currentUser;
//   if (user) {
//     return await user.getIdToken();
//   }
//   return null;
// }

// // 🔴 Logout User
// export async function logout() {
//   await signOut(auth);
// }
import { auth } from "../../firebase";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut 
} from "firebase/auth";

// 🟢 Register User in Firebase
export async function register(email, password) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error) {
    console.error("Firebase Registration Error:", error.message);
    throw error;
  }
}

// 🔵 Get Firebase ID Token
export async function getFirebaseToken() {
  const user = auth.currentUser;
  if (user) {
    return await user.getIdToken();
  }
  return null;
}

// 🔴 Logout
export async function logout() {
  await signOut(auth);
}

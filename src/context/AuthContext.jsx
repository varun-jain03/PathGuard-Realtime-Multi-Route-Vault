import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";
import { useState, createContext, useEffect, useContext } from "react";
import { auth } from "../firebase/firebase";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const register = async (email, password) => {
    try {
      setLoading(true);
      const res = await createUserWithEmailAndPassword(auth, email, password);
      localStorage.setItem(
        "pathguardUser",
        JSON.stringify({
          uid: res.user.uid,
          email: res.user.email,
        })
      )
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);
      const res = await signInWithEmailAndPassword(auth, email, password);
      localStorage.setItem(
        "pathguardUser",
        JSON.stringify({
          uid: res.user.uid,
          email: res.user.email
        })
      )
    } finally {
      setLoading(false);
    }
  }

  const logout = async () => {
    await signOut(auth);
    localStorage.removeItem("pathguardUser")
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        loading,
        setLoading
      }}
    >
      {authReady && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

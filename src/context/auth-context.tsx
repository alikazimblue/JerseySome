"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  GoogleAuthProvider,
  User,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { syncUserProfile } from "@/actions/users";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  authMessage: string;
  clearAuthMessage: () => void;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  googleSignIn: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [authMessage, setAuthMessage] = useState("");

  useEffect(() => {
    return onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        document.cookie = "__session=client-authenticated; path=/; max-age=604800; SameSite=Lax";
        void syncUserProfile(nextUser.uid, nextUser.email ?? "", nextUser.displayName ?? "").catch(() => undefined);
      } else {
        document.cookie = "__session=; path=/; max-age=0; SameSite=Lax";
      }
      setLoading(false);
    });
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      signIn: async (email, password) => {
        await signInWithEmailAndPassword(auth, email, password);
      },
      signUp: async (email, password) => {
        await createUserWithEmailAndPassword(auth, email, password);
      },
      googleSignIn: async () => {
        await signInWithPopup(auth, new GoogleAuthProvider());
      },
      resetPassword: async (email) => {
        await sendPasswordResetEmail(auth, email);
      },
      logOut: async () => {
        await signOut(auth);
        document.cookie = "__session=; path=/; max-age=0; SameSite=Lax";
        setAuthMessage("You have been successfully signed out.");
      },
      authMessage,
      clearAuthMessage: () => setAuthMessage("")
    }),
    [user, loading, authMessage]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}

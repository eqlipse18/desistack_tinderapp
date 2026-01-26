"use client";
import { doc, onSnapshot } from "firebase/firestore";
import { UserProfile } from "../lib/types";
import { db } from "../lib/firebase";
import { useState, useEffect, useCallback } from "react";

interface UserProfileResult {
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

export function useUserProfile(userId: string | undefined): UserProfileResult {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (!userId) {
      setProfile(null);
      setLoading(false);
      setError(null);
      return;
    }
    setLoading(true);
    setError(null);
    const useRef = doc(db, "users", userId);
    const unsubscribe = onSnapshot(
      useRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const profileData = snapshot.data() as UserProfile;
          if (profileData.profileComplete) {
            const profileWithId = {
              ...profileData,
              uid: userId,
            };
            setProfile(profileWithId);
            setError(null);
          } else {
            setProfile(null);
            setError("null");
          }
        }
        setLoading(false);
      },
      (err) => {
        console.error("Error fetching user profile:", err);
        setError(err.message);
        setProfile(null);
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, [userId]);
  const refresh = useCallback(async () => {
    //realtime action listener handles updates so no action needed
  }, []);
  return { profile, loading, error, refresh };
}

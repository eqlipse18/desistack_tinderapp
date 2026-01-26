"use client";
import { useFireBaseAuth } from "@/hooks/useFireBaseAuth";
import MainLayout from "../components/MainLayout";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useActiveTab } from "@/hooks/useActiveTab";
// import { useRouter } from "next/router";
import { useRouter } from "next/navigation";

import { act, use, useEffect } from "react";
import AppLoader from "@/components/AppLoader";
import MessagePage from "./message/page";
import DiscoveryPage from "./discovery/page";
import MatchesPage from "./matches/page";
import ProfilePage from "./profile/page";

export default function Home() {
  const { user, loading: userLoading } = useFireBaseAuth();
  const { profile, loading: profileloading } = useUserProfile(user?.uid);
  const [activeTab, setActiveTab] = useActiveTab("activeTab", "discovery");
  const router = useRouter();
  useEffect(() => {
    if (userLoading) return;
    if (!user) {
      router.push("/login");
      return;
    }
    if (user && !profile && !profileloading) {
      router.push("/user-onboarding");
    }
  }, [user, userLoading, profile, profileloading, router]);

  const handleSelectMatch = () => {
    setActiveTab("messages");
  };

  if (userLoading) {
    return <AppLoader message="Checking authentication" />;
  }
  if (profileloading) {
    return <AppLoader message="Loading profile..." />;
  }
  if (!user) {
    return <AppLoader message="Redirecting to login..." />;
  }
  if (!profile) {
    return <AppLoader message="Redirecting to profile Setup..." />;
  }

  console.log("User in homepage:", user);
  return (
    <MainLayout
      user={user}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      profile={profile}
    >
      {activeTab === "messages" ? (
        <MessagePage user={user} onSelectMatch={handleSelectMatch} />
      ) : activeTab === "discovery" ? (
        <DiscoveryPage user={user} onSelectMatch={handleSelectMatch} />
      ) : activeTab === "matches" ? (
        <MatchesPage user={user} onSelectMatch={handleSelectMatch} />
      ) : activeTab === "profile" ? (
        <ProfilePage user={user} onSelectMatch={handleSelectMatch} />
      ) : null}
    </MainLayout>
  );
}

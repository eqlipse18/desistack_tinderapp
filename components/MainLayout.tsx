import React from "react";
import { User } from "@firebase/auth-types";
import { UserProfile } from "@/lib/types";
import ResponsiveNavigation from "./ResponsiveNavigation";

// const MainLayout = () => {
//   return <div>MainLayout</div>;
// };

// export default MainLayout;
type MainLayoutProps = {
  user: User;
  profile: UserProfile;
  activeTab: string;
  onTabChange: (tab: string) => void;
  children: React.ReactNode;
};

const MainLayout = ({
  user,
  profile,
  activeTab,
  onTabChange,
  children,
}: MainLayoutProps) => {
  return (
    <div className="min-h-screen bg-black flex relative pb-20 md:pb-0">
      <div className="hidden lg:block  fixed top-0 left-0 h-screen">
        <ResponsiveNavigation
          activeTab={activeTab}
          onTabChange={onTabChange}
          user={user}
          profile={profile}
        />
      </div>
      <div className="flex-1 lg:ml-80 pb-16 lg:pb-0">{children}</div>
      <div className=" lg:hidden  fixed bottom-0 left-0  right-0 h-screen">
        <ResponsiveNavigation
          activeTab={activeTab}
          onTabChange={onTabChange}
          user={user}
          profile={profile}
        />
      </div>
    </div>
  );
};

export default MainLayout;

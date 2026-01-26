// import React from "react";

// type ResponsiveNavigationProps = {
//   activeTab: string;
//   onTabChange: (tab: string) => void;
// };
// export default function ResponsiveNavigation({
//   activeTab,
//   onTabChange,
// }: ResponsiveNavigationProps) {
//   return <div>{/* use activeTab and onTabChange here */}</div>;
// }

import { User } from "@firebase/auth-types";
import { UserProfile } from "@/lib/types";

type ResponsiveNavigationProps = {
  activeTab: string;
  onTabChange: (tab: string) => void;
  user: User;
  profile: UserProfile;
};

const ResponsiveNavigation = ({
  activeTab,
  onTabChange,
  user,
  profile,
}: ResponsiveNavigationProps) => {
  return <div>{/* navigation UI */}</div>;
};

export default ResponsiveNavigation;

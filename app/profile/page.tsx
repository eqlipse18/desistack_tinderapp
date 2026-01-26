import React from "react";

interface ProfilePageProps {
  user: any;
  onSelectMatch: (match: any) => void;
}
const ProfilePage: React.FC<ProfilePageProps> = ({ user, onSelectMatch }) => {
  return <div>page</div>;
};
export default ProfilePage;

import React from "react";

type MatchesPageProps = {
  user: any;
  onSelectMatch: (match: any) => void;
};
const MatchesPage: React.FC<MatchesPageProps> = ({ user, onSelectMatch }) => {
  return <div>page</div>;
};
export default MatchesPage;

import React from "react";

interface DiscoveryPageProps {
  user: any;
  onSelectMatch: (match: any) => void;
}
const DiscoveryPage: React.FC<DiscoveryPageProps> = ({
  user,
  onSelectMatch,
}) => {
  return <div>page</div>;
};
export default DiscoveryPage;

import React from "react";

interface MessagePageProps {
  user: any;
  onSelectMatch: (match: any) => void;
}
const MessagePage: React.FC<MessagePageProps> = ({ user, onSelectMatch }) => {
  return <div>page</div>;
};

export default MessagePage;

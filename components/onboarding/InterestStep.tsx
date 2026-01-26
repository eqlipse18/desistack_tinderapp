import { UserProfile } from "@/lib/types";
import React from "react";
interface InterestStepProps {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
}
const InterestStep = ({ profile, updateProfile }: InterestStepProps) => {
  return <div>InterestStep</div>;
};

export default InterestStep;

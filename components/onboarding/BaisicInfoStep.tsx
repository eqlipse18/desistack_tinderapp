import { UserProfile } from "@/lib/types";
import React from "react";

interface BasicInfoStepProps {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
}

const BaisicInfoStep = ({ profile, updateProfile }: BasicInfoStepProps) => {
  return <div>BaisicInfoSteo</div>;
};

export default BaisicInfoStep;

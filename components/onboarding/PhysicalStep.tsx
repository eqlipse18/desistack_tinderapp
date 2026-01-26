import { UserProfile } from "@/lib/types";
import React from "react";
interface PhysicalStepProps {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
}
const PhysicalStep = ({ profile, updateProfile }: PhysicalStepProps) => {
  return <div>PhysicalStep</div>;
};

export default PhysicalStep;

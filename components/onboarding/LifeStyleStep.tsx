import { UserProfile } from "@/lib/types";
import React from "react";
interface LifeStyleStepProps {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
}
const LifeStyleStep = ({ profile, updateProfile }: LifeStyleStepProps) => {
  return <div>LifeStyleStep</div>;
};

export default LifeStyleStep;

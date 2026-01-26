import { UserProfile } from "@/lib/types";
import React from "react";
interface LocationStepProps {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
}
const LocationStep = ({ profile, updateProfile }: LocationStepProps) => {
  return <div>LocationStep</div>;
};

export default LocationStep;

import { UserProfile } from "@/lib/types";
import React from "react";

interface JobEducationBioStepProps {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
}
const JobEducationBioStep = ({
  profile,
  updateProfile,
}: JobEducationBioStepProps) => {
  return <div>JobEducationBioStep</div>;
};

export default JobEducationBioStep;

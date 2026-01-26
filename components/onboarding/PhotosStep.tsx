import { UserProfile } from "@/lib/types";
import React from "react";

interface PhotosStepProps {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
}
const PhotosStep = ({ profile, updateProfile }: PhotosStepProps) => {
  return <div>PhotosStep</div>;
};

export default PhotosStep;

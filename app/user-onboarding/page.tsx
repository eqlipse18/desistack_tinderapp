"use client";
import BaisicInfoStep from "@/components/onboarding/BaisicInfoStep";
import InterestStep from "@/components/onboarding/InterestStep";
import JobEducationBioStep from "@/components/onboarding/JobEducationBioStep";
import LifeStyleStep from "@/components/onboarding/LifeStyleStep";
import PhotosStep from "@/components/onboarding/PhotosStep";
import PhysicalStep from "@/components/onboarding/PhysicalStep";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useFireBaseAuth } from "@/hooks/useFireBaseAuth";
import { useOnboarding } from "@/hooks/useOnboarding";
import { ONBOARDING_STEPS } from "@/lib/common-utils";
import { db } from "@/lib/firebase";
import { Progress } from "@radix-ui/react-progress";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import {
  ArrowLeft,
  ArrowLeftCircle,
  ArrowRight,
  Check,
  CheckIcon,
} from "lucide-react";
import next from "next";
import { useRouter } from "next/navigation";
import React, { use } from "react";
import { useState } from "react";
import toast from "react-hot-toast";

type Props = {
  user: any;
};
const page = () => {
  const [saving, setSaving] = useState(false);
  const { user, loading, logout } = useFireBaseAuth();

  const {
    currentStep,
    profile,
    updateProfile,
    nextStep,
    prevStep,
    gotoStep,
    getOverallCompletion,
    getStepCompletion,
  } = useOnboarding();

  const router = useRouter();
  const steps = ONBOARDING_STEPS;
  const handlelogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully");
      router.push("/login");
    } catch (error) {
      console.error("Error during logout");
      toast.error("failed to logout");
    }
  };
  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      await setDoc(doc(db, "user", user?.uid), {
        ...profile,
        profileComplete: true,
        createdAt: new Date(),
        uid: user.uid,
        email: user.email,
        isOnline: true,
        lastSeen: new Date(),
      });
      localStorage.removeItem("onboarding_step");
      localStorage.removeItem("onboarding_profile");
      localStorage.removeItem("last_onboarding_user_id");
      toast.success("Welcome to the dating world");
      router.push("/");
    } catch (error) {
      console.log("failde to save", error);
      toast.error("Failed to save profile please try again");
    } finally {
      setSaving(false);
    }
  };
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <BaisicInfoStep profile={profile} updateProfile={updateProfile} />
        );

      case 2:
        return <InterestStep profile={profile} updateProfile={updateProfile} />;

      case 3:
        return (
          <LifeStyleStep profile={profile} updateProfile={updateProfile} />
        );

      case 4:
        return <PhysicalStep profile={profile} updateProfile={updateProfile} />;

      case 5:
        return (
          <LifeStyleStep profile={profile} updateProfile={updateProfile} />
        );

      case 6:
        return (
          <JobEducationBioStep
            profile={profile}
            updateProfile={updateProfile}
          />
        );

      case 7:
        return <PhotosStep profile={profile} updateProfile={updateProfile} />;

      default:
        return null;
    }
  };

  const canProceed = getStepCompletion(currentStep);
  const isLastStep = currentStep === 7;

  return (
    <div className="min-h-screen bg-linear-to-br from-pink-50 via-purple-50 to-indigo-50">
      <div className="md:hidden bg-white border-b shadow-sm">
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={handlelogout}
              className="p-1 rounded-full hover:bg-white/20 transition-all duration-200"
              title="Logout"
            >
              <ArrowLeftCircle className="h-6 w-6 text-white group-hover:text-gray-200 transition-colors" />
            </button>

            <h1 className="text-lg font-bold text-gray-900">
              Complete Profile
            </h1>
            <span className="text-sm font-medium text-gray-900">
              {getOverallCompletion()}%
            </span>
          </div>
          {/* <Progress value={getOverallCompletion()} className="h-2" /> */}
          <Progress
            value={getOverallCompletion()}
            className="relative h-2 w-full bg-white/20 rounded-full overflow-hidden"
          >
            {/* <Progress.Indicator
              className="h-full bg-white transition-all"
              style={{ width: `${getOverallCompletion()}%` }}
            /> */}
            <Progress
              value={getOverallCompletion()}
              className="relative h-2 w-full bg-gray-200 rounded-full overflow-hidden"
            >
              <div
                className="h-full bg-pink-500 transition-all"
                style={{ width: `${getOverallCompletion()}%` }}
              />
            </Progress>
          </Progress>
        </div>
        <div className="flex justify-between p-4">
          {steps.map((step) => (
            <button
              key={step.id}
              onClick={() => {
                const isAccessible =
                  step.id === 1 || getStepCompletion(step.id - 1);
                if (isAccessible) gotoStep(step.id);
              }}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all  ${currentStep == step.id ? "bg-gray-900 text-white shadow-glow" : getStepCompletion(step.id) ? "bg-green-500 text-white" : "bg-gray-200 text-gray-500"} `}
            >
              {getStepCompletion(step.id) ? (
                <Check className="h-4 w-4" />
              ) : (
                step.id
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="flex justify-center items-start">
        <div className="hidden md:block w-80 bg-linear-to-b from-pink-500 to-red-500 min-h-screen p-6 text-white">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-2xl font-bold">Complete Your Profile</h1>
              <button
                onClick={handlelogout}
                className="p-1 rounded-full hover:bg-white/20 transition-all duration-200"
                title="Logout"
              >
                <ArrowLeftCircle className="h-6 w-6 text-white group-hover:text-gray-200 transition-colors" />
              </button>
            </div>
            <div
              className="flex items-center space-x-2 mb-4
            "
            >
              {/* <Progress
                value={getOverallCompletion()}
                className=" flex-1 bg-white/20"
              /> */}
              <Progress
                value={getOverallCompletion()}
                className="relative h-2 w-full bg-gray-200 rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-pink-500 transition-all"
                  style={{ width: `${getOverallCompletion()}%` }}
                />
              </Progress>

              <span className="flex items-center space-x-2 mb-4">
                {getOverallCompletion()}%
              </span>
            </div>
          </div>
          <div className="space-y-4">
            {steps.map((step) => (
              <div
                key={step.id}
                onClick={() => {
                  const isAccessible =
                    step.id === 1 || getStepCompletion(step.id - 1);
                  if (isAccessible) gotoStep(step.id);
                }}
                className={` flex  w-8 h-8 rounded-lg  items-center space-x-3 cursor-pointer transition-all  ${currentStep == step.id ? "bg-white/20 shadow-lg" : "hover:bg-white/10"} `}
              >
                <div
                  className={`w-10 h-10 rounded-full items-center justify-center text-lg ${getStepCompletion(step.id) ? "bg-green-500 text-white" : currentStep === step.id ? "bg-white text-pink-500" : "bg-white/20"}`}
                >
                  {getStepCompletion(step.id) ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    step.icon
                  )}
                </div>
                <div>
                  <p className="font-medium">{step.title}</p>
                  <p>
                    {getStepCompletion(step.id) ? "Completed" : "Incomplete"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* {   Main content} */}

        <div className="flex-1 md:p-8 p-4">
          <div>
            <div className="max-w-2xl mx-auto">
              <Card
                className="shadow-xl border-0
bg-white/20 backdrop-blur-sm"
              >
                <CardContent className="p-8">
                  {renderStep()}

                  <div className="flex justify-between mt-8">
                    <Button
                      variant="outline"
                      onClick={prevStep}
                      disabled={currentStep === 1}
                      className="flex  items-center space-x-2 bg-transparent"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Previous</span>
                    </Button>
                    {isLastStep ? (
                      <Button
                        variant="outline"
                        onClick={prevStep}
                        disabled={
                          !canProceed || saving || profile.photos.length < 2
                        }
                        className="bg-linear-to-r from-pink-500 to-red-500  hover:from-pink-600 hover:to-red-600 text-white flex items-center space-x-2"
                      >
                        {/*                       
                      <ArrowLeft className="h-4 w-4" />
                    <span>Previous</span> */}
                        {saving ? "Saving..." : "Complete Profile"}
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        onClick={nextStep}
                        disabled={!canProceed}
                        className="bg-linear-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white flex items-center space-x-2 "
                      >
                        <span>Next</span>
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default page;

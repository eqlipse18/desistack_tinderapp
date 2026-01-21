"use client";
import { useFireBaseAuth } from "@/hooks/useFireBaseAuth";
import MainLayout from "../components/MainLayout";

export default function Home() {
  const { user, loading: userLoading } = useFireBaseAuth();

  return <MainLayout></MainLayout>;
}

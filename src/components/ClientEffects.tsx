"use client";
import dynamic from "next/dynamic";
const CustomCursor  = dynamic(() => import("@/components/CustomCursor"),  { ssr: false });
const AmbientCanvas = dynamic(() => import("@/components/AmbientCanvas"), { ssr: false });
export default function ClientEffects() {
  return (<><AmbientCanvas /><CustomCursor /></>);
}

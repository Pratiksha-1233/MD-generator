"use client";

import { Plus, X } from "lucide-react";
import { useState } from "react";
import Colors from "./colors";
import { philosophies } from "./options";
import { useGeneratorStore } from "@/app/config";
import Philosophies from "./philosophies";
import Mood from "./mood";
import Fonts from "./fonts";
import ComponentStyles from "./ComponentStyles";
import LayoutPrinciples from "./LayoutPrinciples";
import DepthElevation from "./depthElevation";
import DesignGuidelines from "./DesignGuidelines";
import ResponsiveBehavior from "./ResponsiveBehavior";
import AgentPromptGuide from "./AgentPromptGuide";

export default function Design() {

  return (
    <div className="flex flex-col items-center gap-6">
      
      <div>
        <label className="mb-2 block text-lg font-medium">Visual Theme & Atmosphere</label>
        <div className="w-full max-w-4xl p-5 rounded-lg border border-gray-700 p-4l">
          <Mood />
          <Philosophies />
        </div>
        
      </div>
      <Colors />
      <Fonts/>
      <ComponentStyles/>
      <LayoutPrinciples/>
      <DepthElevation/>
      <DesignGuidelines/>
      <ResponsiveBehavior/>
      <AgentPromptGuide />
    </div>
  );
}

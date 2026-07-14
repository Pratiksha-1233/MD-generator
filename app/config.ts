import { create } from "zustand";
import { authOptions, clientStateOptions, frameworkOptions, localizationOptions, serverStateOptions, testingOptions } from "./components/stack/options";

interface Meta {
  projectName: string,
  description: string,
}

const initialMeta: Meta = {
  projectName: "",
  description: "",
}

interface StackConfig {
  framework: string,
  clientState: string,
  serverState: string,
  localization: string,
  auth: string,
  testing: string,
  gotchas: string[],
}

const initialStack: StackConfig = {
  framework: frameworkOptions[0].value,
  clientState: clientStateOptions[0].value,
  serverState: serverStateOptions[0].value,
  localization: localizationOptions[0].value,
  auth: authOptions[0].value,
  testing: testingOptions[0].value,
  gotchas: [],
}

interface Color {
  role: string;
  hex: string;
}

export interface Palette {
  name: string;
  colors: Color[];
}

export type Font = {
  type: string;
  family: string;
  usedFor: string[];
};

export type Typography = {
  element: string;
  size: string;
};

export interface ButtonStyle {
  type: string;
  color: string;
  states: string[];
}

export interface InputStyle {
  states: string[];
}

export interface CardStyle {
  features: string[];
}

export interface NavigationStyle {
  features: string[];
}

export interface FeedbackStyle {
  types: string[];
}
export interface GridSystem {
  columns: string;
}

export interface SpacingScale {
  token: string;
  value: string;
}

export interface LayoutPhilosophy {
  points: string[];
}
export interface ElevationLevel {
  level: string;
  usage: string;
}
export interface BorderRadius {
  token: string;
  value: string;
}
export interface DesignGuideline {
  doPoints: string[];
  dontPoints: string[];
}
export interface ResponsiveBehavior {
  breakpoints: {
    device: string;
    width: string;
  }[];
  rules: string[];
  collapsingStrategy: string[];
}
export interface AgentPromptGuide {
  instructions: string[];
}
interface DesignConfig {
  philosophies: string[],
  mood: string,
  palettes: Palette[],
  fonts: Font[],
  typography: Typography[],
  buttonStyles: ButtonStyle[];
  inputStyles: InputStyle[];
  cardStyles: CardStyle[];
  navigationStyles: NavigationStyle[];
  feedbackStyles: FeedbackStyle[];
  gridSystems: GridSystem[];
  spacingScales: SpacingScale[];
  layoutPhilosophies: LayoutPhilosophy[];
  elevationLevels: ElevationLevel[];
  borderRadius: BorderRadius[];
  designGuidelines: DesignGuideline[];
  responsiveBehavior: ResponsiveBehavior[];
  agentPromptGuide: AgentPromptGuide[];
}

const initialDesign: DesignConfig = {
  philosophies: ["Professional", "Minimal", "User-Centric"],
  mood: "Suitable for large scale cargo management",
  palettes: [
    {
      name: "",
      colors: [
        { role: "Primary", hex: "#000099" },
        { role: "Title Blue", hex: "#0d3d6e" },
        { role: "Primary Text", hex: "#030202" },
      ],
    },
  ],
  fonts: [
    {
      type: "",
      family: "",
      usedFor: [""],
    },
  ],

  typography: [
    {
      element: "",
      size: "",
    },
  ],
  buttonStyles: [
    {
      type: "",
      color: "",
      states: [""],
    },
  ],

  inputStyles: [
    {
      states: [""],
    },
  ],

  cardStyles: [
    {
      features: [""],
    },
  ],

  navigationStyles: [
    {
      features: [""],
    },
  ],

  feedbackStyles: [
    {
      types: [""],
    },
  ],
  gridSystems: [
    {
      columns: "",
    },
  ],

  spacingScales: [
    {
      token: "",
      value: "",
    },
  ],

  layoutPhilosophies: [
    {
      points: [""],
    },
  ],

  elevationLevels: [
    {
      level: "",
      usage: "",
    },
  ],
  borderRadius: [
  {
    token: "",
    value: "",
  },
  ],

  designGuidelines: [
      {
        doPoints: [
          "Use semantic colors",
          "Follow spacing scale",
          "Maintain accessibility",
          "Reuse component patterns",
          "Keep hierarchy clear",
        ],
        dontPoints: [
          "Hardcode random colors",
          "Skip focus states",
          "Mix typography styles",
          "Use inconsistent spacing",
          "Ignore mobile layouts",
        ],
      },
    ],

    responsiveBehavior: [
    {
      breakpoints: [
        {
          device: "Mobile",
          width: "< 768px",
        },
        {
          device: "Tablet",
          width: "768px+",
        },
        {
          device: "Desktop",
          width: "992px+",
        },
        {
          device: "Large Desktop",
          width: "1200px+",
        },
      ],

      rules: [
        "Mobile-first",
        "Minimum touch target 44px",
        "Stack layouts on smaller screens",
        "Avoid horizontal scrolling",
      ],

      collapsingStrategy: [
        "Navigation → Hamburger Menu",
        "Grid → Single Column",
        "Modal → Full Screen",
      ],
    },
  ],

  agentPromptGuide: [
    {
      instructions: [
        "Follow typography hierarchy",
        "Use semantic colors",
        "Respect spacing system",
        "Maintain accessibility",
        "Keep layouts responsive",
        "Reuse existing patterns",
      ],
    },
  ],
};

interface GeneratorStore {
  meta: Meta,
  stack: StackConfig,
  design: DesignConfig,

  updateMeta: (name: Partial<Meta>) => void,
  updateStack: (stackData: Partial<StackConfig>) => void,
  updateDesign: (stackData: Partial<DesignConfig>) => void,
}

export const useGeneratorStore = create<GeneratorStore>((set) => ({
  meta: initialMeta,
  stack: initialStack,
  design: initialDesign,

  updateMeta: (data) =>
    set((state) => ({
      meta: {
        ...state.meta,
        ...data,
      },
    })),
  
  updateStack: (data) =>
    set((state) => ({
      stack: {
        ...state.stack,
        ...data,
      },
    })),

  updateDesign: (data) =>
    set((state) => ({
      design: {
        ...state.design,
        ...data,
      },
    })),
}))
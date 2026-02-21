export type FeatureToggle = {
  enabledByDefault: boolean;
  description: string;
};

export type TemplateFeatures = {
  tools: {
    transparencyTool: FeatureToggle;
    addAudioToVideoTool: FeatureToggle;
  };
  comparisons: {
    enabledByDefault: boolean;
    description: string;
  };
};

export const FEATURES: TemplateFeatures = {
  tools: {
    transparencyTool: {
      enabledByDefault: false,
      description: "Optional content transparency checker page",
    },
    addAudioToVideoTool: {
      enabledByDefault: false,
      description: "Optional asset batch utility page",
    },
  },
  comparisons: {
    enabledByDefault: false,
    description: "Optional comparison marketing pages",
  },
};

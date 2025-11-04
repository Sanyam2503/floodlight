
export interface GroundingSource {
  web?: {
    // Fix: Made uri and title optional to align with the Gemini API's GroundingChunk type.
    uri?: string;
    title?: string;
  };
  maps?: {
    // Fix: Made uri and title optional to align with the Gemini API's GroundingChunk type.
    uri?: string;
    title?: string;
  };
}

export interface UVariable {
  key: string;
  value: string;
}

export interface FloodlightActivity {
  activityGroup: string;
  activityName: string;
  tagType: 'Counter' | 'Sales';
  countingMethod: 'Standard' | 'Unique' | 'Per Session';
  description: string;
  uVariables: UVariable[];
}

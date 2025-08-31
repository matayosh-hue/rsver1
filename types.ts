
export type ReadingSkillType =
  | 'dependency_parsing'
  | 'anaphora_resolution'
  | 'paraphrase_recognition'
  | 'inference'
  | 'image_identification'
  | 'example_identification';

export interface ReadingSkill {
  id: ReadingSkillType;
  name: string;
  description: string;
}

export interface AnalysisResult {
  skill: ReadingSkillType;
  explanation: string;
  japaneseSkillName: string;
}

export interface ImageData {
  data: string; // base64 encoded data
  mimeType: string;
}

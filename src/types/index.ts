export type Role = 'user' | 'assistant';

export type TaskType =
  | 'code_app'
  | 'image_gen'
  | 'video_gen'
  | 'video_analysis'
  | 'file_creation'
  | 'web_search'
  | 'data_analysis'
  | 'deep_reasoning'
  | 'general';

export type AttachmentCategory =
  | 'image'
  | 'video'
  | 'audio'
  | 'pdf'
  | 'document'
  | 'code'
  | 'archive'
  | 'other';

export type VideoAnalysisPreset =
  | 'full_astra'
  | 'timestamps'
  | 'transcript'
  | 'ocr_ui'
  | 'critique'
  | 'qa';

export interface Attachment {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  base64?: string;
  previewUrl?: string;
  thumbnailUrl?: string;
  category?: AttachmentCategory;
  serverFileId?: string;
  geminiFileUri?: string;
  geminiFileName?: string;
  extractedText?: string;
  durationSec?: number;
  width?: number;
  height?: number;
  uploadStatus?: 'uploading' | 'processing' | 'ready' | 'error';
  uploadProgress?: number;
  error?: string;
  analysisPreset?: VideoAnalysisPreset;
}

export interface Citation {
  title: string;
  url: string;
}

export interface Artifact {
  id: string;
  title: string;
  type: 'html' | 'react' | 'svg' | 'markdown' | 'csv' | 'json' | 'image' | 'presentation' | 'code';
  language?: string;
  content: string;
  createdAt: number;
}

export interface GeneratedFile {
  id: string;
  name: string;
  format: string;
  content: string;
  size?: string;
  title?: string;
  description?: string;
  meta?: {
    slidesCount?: number;
    rowsCount?: number;
    filesCount?: number;
  };
}

export interface SubAgentStatus {
  id: string;
  name: string;
  role: string;
  model: string;
  status: 'pending' | 'running' | 'completed' | 'error';
  durationMs?: number;
  summary?: string;
}

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: number;
  detectedTask?: TaskType;
  thinking?: string;
  thinkingDurationSeconds?: number;
  thinkingLevelUsed?: ThinkingMode;
  citations?: Citation[];
  artifacts?: Artifact[];
  attachments?: Attachment[];
  generatedFiles?: GeneratedFile[];
  imageUrl?: string;
  imagePrompt?: string;
  videoUrl?: string;
  videoPrompt?: string;
  videoAspectRatio?: '16:9' | '9:16';
  isStreaming?: boolean;
  cached?: boolean;
  agentMode?: 'agent_colony' | 'simple_ai';
  bossVerified?: boolean;
  cloudProgress?: string[];
  cloudSpecs?: { ram: string; storage: string; os: string };
  activeModel?: string;
  matchedSkills?: string[];
  matchedSkillSources?: string[];
  colonyProgress?: {
    currentAgentIndex: number;
    stageLabel: string;
    stageNote?: string;
    completed: boolean;
    model?: string;
    ceoModel?: string;
    complexity?: 'easy' | 'medium' | 'hard' | 'extreme';
    autoThinking?: ThinkingMode;
    matchedDomains?: string[];
    matchedSkills?: string[];
    subAgents?: SubAgentStatus[];
  };
  error?: string;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
  workspaceId?: string;
  pinned?: boolean;
}

export interface Workspace {
  id: string;
  name: string;
  description: string;
  systemInstruction: string;
  icon: string;
  color: string;
}

export type GeminiModelId =
  | 'gemini-3.5-flash'
  | 'gemini-3.1-flash-lite';

export type ThinkingMode = 'AUTO' | 'NONE' | 'MINIMAL' | 'LOW' | 'MEDIUM' | 'HIGH';

export interface AppSettings {
  theme: 'dark' | 'light';
  model: GeminiModelId;
  enableWebSearch: boolean;
  cognitiveBrain: boolean;
  thinkingLevel: ThinkingMode;
  modelThinking: Partial<Record<GeminiModelId, ThinkingMode>>;
  ttsVoice: 'Kore' | 'Puck' | 'Fenrir' | 'Zephyr' | 'Charon';
  customSystemInstruction: string;
}

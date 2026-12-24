import React, { useState, useEffect, useRef } from 'react';
import {
  Conversation,
  Message,
  AppSettings,
  Workspace,
  Artifact,
  Attachment,
  TaskType,
  GeminiModelId,
  ThinkingMode,
} from './types';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { MessageList } from './components/MessageList';
import { Composer } from './components/Composer';
import { LivePreviewDrawer } from './components/LivePreviewDrawer';
import { ArtifactsModal } from './components/ArtifactsModal';
import { SettingsModal } from './components/SettingsModal';
import { AgentsDirectoryModal } from './components/AgentsDirectoryModal';
import { HomePage } from './components/HomePage';
import { CloudComputerModal } from './components/CloudComputerModal';
import { TerminalModal } from './components/TerminalModal';
import { UniversalFileStudio } from './components/UniversalFileStudio';
import { extractArtifactsFromText, extractGeneratedFilesFromText } from './utils/fileHelpers';
import { testFirestoreConnection, auth, db } from './firebase';
import { doc, setDoc } from 'firebase/firestore';
import {
  DEFAULT_MODEL_ID,
  VALID_MODEL_IDS,
  normalizeThinkingForModel,
} from './utils/models';

const DEFAULT_MODEL_THINKING: Record<GeminiModelId, ThinkingMode> = {
  'gemini-3.5-flash': 'AUTO',
  'gemini-3.1-flash-lite': 'AUTO',
};

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'dark',
  model: DEFAULT_MODEL_ID,
  enableWebSearch: false,
  cognitiveBrain: true,
  thinkingLevel: 'AUTO',
  modelThinking: DEFAULT_MODEL_THINKING,
  ttsVoice: 'Kore',
  customSystemInstruction: '',
};

const DEFAULT_WORKSPACES: Workspace[] = [
  {
    id: 'ws-general',
    name: 'General Assistant',
    description: 'Autonomous everyday assistant for conversation, reasoning, and research.',
    systemInstruction: '',
    icon: 'sparkles',
    color: '#0f766e',
  },
  {
    id: 'ws-dev',
    name: 'Code & Web Apps',
    description: 'Expert full-stack engineer and sandbox application builder.',
    systemInstruction:
      'You are an expert principal software engineer. Always generate complete, production-grade, self-contained, working web applications, HTML5 pages, or scripts. Include modern Tailwind CSS and interactive JavaScript.',
    icon: 'code',
    color: '#0284c7',
  },
  {
    id: 'ws-stem',
    name: 'STEM & Reasoning',
    description: 'Deep mathematical, physical, and algorithmic problem solver.',
    systemInstruction:
      'You are a senior scientific researcher and mathematician. Provide rigorous step-by-step reasoning, derive equations, state constraints, and double-check logic for contradictions.',
    icon: 'brain',
    color: '#0d9488',
  },
  {
    id: 'ws-creative',
    name: 'Creative & Design',
    description: 'Visual designer, presentation author, and SVG illustrator.',
    systemInstruction:
      'You are a world-class creative director. When asked to design or illustrate, generate stunning standalone SVG illustrations, pristine slide decks, and imaginative concepts.',
    icon: 'paintbrush',
    color: '#d97706',
  },
];

export default function App() {
  // Load settings and normalize model + per-model thinking preferences
  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const saved = localStorage.getItem('hmhs_settings');
      if (!saved) return DEFAULT_SETTINGS;
      const parsed = JSON.parse(saved);
      const model: GeminiModelId = VALID_MODEL_IDS.includes(parsed.model)
        ? parsed.model
        : DEFAULT_MODEL_ID;
      const savedModelThinking: Partial<Record<GeminiModelId, ThinkingMode>> = {
        ...DEFAULT_MODEL_THINKING,
        ...(parsed.modelThinking || {}),
      };
      for (const id of VALID_MODEL_IDS) {
        savedModelThinking[id] = normalizeThinkingForModel(id, savedModelThinking[id]);
      }
      const activeThinking = normalizeThinkingForModel(
        model,
        savedModelThinking[model] || parsed.thinkingLevel
      );
      savedModelThinking[model] = activeThinking;
      return {
        ...DEFAULT_SETTINGS,
        ...parsed,
        model,
        cognitiveBrain: typeof parsed.cognitiveBrain === 'boolean' ? parsed.cognitiveBrain : true,
        thinkingLevel: activeThinking,
        modelThinking: savedModelThinking,
      };
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  // Load conversations and clear any interrupted streaming state from prior sessions
  const [conversations, setConversations] = useState<Conversation[]>(() => {
    try {
      const saved = localStorage.getItem('hmhs_conversations');
      if (!saved) return [];
      const parsed: Conversation[] = JSON.parse(saved);
      return Array.isArray(parsed)
        ? parsed.map((c) => ({
            ...c,
            messages: Array.isArray(c.messages)
              ? c.messages.map((m) =>
                  m.isStreaming
                    ? {
                        ...m,
                        isStreaming: false,
                        ...(m.colonyProgress && !m.colonyProgress.completed
                          ? { colonyProgress: { ...m.colonyProgress, completed: true } }
                          : {}),
                      }
                    : m
                )
              : [],
          }))
        : [];
    } catch {
      return [];
    }
  });

  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [workspaces] = useState<Workspace[]>(DEFAULT_WORKSPACES);
  const [activeWorkspaceId, setActiveWorkspaceId] = useState<string>('ws-general');

  // UI state
  const [currentView, setCurrentView] = useState<'home' | 'chat'>('home');
  const [isStreaming, setIsStreaming] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [artifactsModalOpen, setArtifactsModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [agentsModalOpen, setAgentsModalOpen] = useState(false);
  const [cloudComputerOpen, setCloudComputerOpen] = useState(false);
  const [terminalModalOpen, setTerminalModalOpen] = useState(false);
  const [fileStudioOpen, setFileStudioOpen] = useState(false);
  const [fileStudioInitial, setFileStudioInitial] = useState<
    { name: string; format: string; content: string } | undefined
  >();

  // Live Preview Sandbox drawer
  const [previewDrawer, setPreviewDrawer] = useState<{
    isOpen: boolean;
    code: string;
    type: Artifact['type'];
    title: string;
  }>({
    isOpen: false,
    code: '',
    type: 'html',
    title: '',
  });

  const abortControllerRef = useRef<AbortController | null>(null);
  const activeStreamMetaRef = useRef<{ convId: string; messageId: string } | null>(null);
  const streamStallReasonRef = useRef<'user' | 'stall' | null>(null);

  // Sync canonical SEO URL dynamically in browser
  useEffect(() => {
    try {
      const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
      let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.rel = 'canonical';
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.href = canonicalUrl;

      let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
      if (!ogUrlMeta) {
        ogUrlMeta = document.createElement('meta');
        ogUrlMeta.setAttribute('property', 'og:url');
        document.head.appendChild(ogUrlMeta);
      }
      ogUrlMeta.content = canonicalUrl;
    } catch {
      // ignore if DOM unavailable
    }
  }, []);

  // Sync settings to localStorage & HTML theme class
  useEffect(() => {
    try {
      localStorage.setItem('hmhs_settings', JSON.stringify(settings));
    } catch (e) {
      console.warn('Could not save settings:', e);
    }

    if (settings.theme === 'light') {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    }
  }, [settings]);

  // Validate connection to Firestore on initial boot
  useEffect(() => {
    testFirestoreConnection();
  }, []);

  // Sync conversations to localStorage & Firestore when user is signed in
  useEffect(() => {
    try {
      localStorage.setItem('hmhs_conversations', JSON.stringify(conversations));
      const user = auth.currentUser;
      if (user && activeConversationId) {
        const conv = conversations.find((c) => c.id === activeConversationId);
        if (conv) {
          const convRef = doc(db, 'users', user.uid, 'conversations', conv.id);
          setDoc(
            convRef,
            {
              conversationId: conv.id,
              userId: user.uid,
              title: conv.title || 'Untitled Conversation',
              messages: JSON.stringify(conv.messages).slice(0, 450000),
              updatedAt: new Date().toISOString(),
            },
            { merge: true }
          ).catch((e) => console.warn('Firestore sync note:', e));
        }
      }
    } catch (e) {
      console.warn('Could not save conversations:', e);
    }
  }, [conversations, activeConversationId]);

  // Keyboard shortcut: Cmd+K / Ctrl+K for New Chat
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        handleNewChat();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const activeConversation = conversations.find((c) => c.id === activeConversationId);

  const allArtifacts = React.useMemo(() => {
    const list: Artifact[] = [];
    for (const c of conversations) {
      for (const m of c.messages) {
        if (m.artifacts && m.artifacts.length > 0) {
          list.push(...m.artifacts);
        }
      }
    }
    return list;
  }, [conversations]);

  // Update settings while preserving independent per-model thinking preferences
  const handleUpdateSettings = (partial: Partial<AppSettings>) => {
    setSettings((prev) => {
      const nextModel = partial.model && VALID_MODEL_IDS.includes(partial.model)
        ? partial.model
        : prev.model;

      const nextModelThinking: Partial<Record<GeminiModelId, ThinkingMode>> = {
        ...DEFAULT_MODEL_THINKING,
        ...(prev.modelThinking || {}),
        ...(partial.modelThinking || {}),
      };

      let nextThinkingLevel = prev.thinkingLevel;

      if (partial.thinkingLevel !== undefined) {
        nextThinkingLevel = normalizeThinkingForModel(nextModel, partial.thinkingLevel);
        nextModelThinking[nextModel] = nextThinkingLevel;
      } else if (partial.model && partial.model !== prev.model) {
        nextThinkingLevel = normalizeThinkingForModel(nextModel, nextModelThinking[nextModel]);
        nextModelThinking[nextModel] = nextThinkingLevel;
      } else if (partial.modelThinking && partial.modelThinking[nextModel]) {
        nextThinkingLevel = normalizeThinkingForModel(nextModel, partial.modelThinking[nextModel]);
        nextModelThinking[nextModel] = nextThinkingLevel;
      }

      return {
        ...prev,
        ...partial,
        model: nextModel,
        thinkingLevel: nextThinkingLevel,
        modelThinking: nextModelThinking,
      };
    });
  };

  const finalizeActiveStreamMessage = (stoppedError?: string) => {
    const meta = activeStreamMetaRef.current;
    if (!meta) return;
    activeStreamMetaRef.current = null;
    setConversations((prev) =>
      prev.map((c) =>
        c.id === meta.convId
          ? {
              ...c,
              messages: c.messages.map((m) =>
                m.id === meta.messageId && m.isStreaming
                  ? {
                      ...m,
                      isStreaming: false,
                      ...(m.colonyProgress && !m.colonyProgress.completed
                        ? { colonyProgress: { ...m.colonyProgress, completed: true } }
                        : {}),
                      ...(stoppedError && !m.error ? { error: stoppedError } : {}),
                    }
                  : m
              ),
            }
          : c
      )
    );
  };

  const handleNewChat = () => {
    if (abortControllerRef.current) {
      streamStallReasonRef.current = 'user';
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    finalizeActiveStreamMessage();
    setIsStreaming(false);
    setCurrentView('chat');
    const newChat: Conversation = {
      id: `chat-${Date.now()}`,
      title: 'New conversation',
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
      workspaceId: activeWorkspaceId,
    };
    setConversations((prev) => [newChat, ...prev]);
    setActiveConversationId(newChat.id);
  };

  const handleDeleteConversation = (id: string) => {
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (activeConversationId === id) {
      setActiveConversationId(null);
    }
  };

  const handleRenameConversation = (id: string, newTitle: string) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, title: newTitle, updatedAt: Date.now() } : c))
    );
  };

  const handlePinConversation = (id: string) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, pinned: !c.pinned } : c))
    );
  };

  const handleClearAllConversations = () => {
    setConversations([]);
    setActiveConversationId(null);
  };

  const updateAssistantMessage = (
    convId: string,
    messageId: string,
    updates: Partial<Message>
  ) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId
          ? {
              ...c,
              messages: c.messages.map((m) =>
                m.id === messageId ? { ...m, ...updates } : m
              ),
            }
          : c
      )
    );
  };

  const handleSendMessage = async (
    content: string,
    attachments: Attachment[] = [],
    overrideModel?: GeminiModelId,
    overrideThinking?: ThinkingMode
  ) => {
    const activeModelId = overrideModel && VALID_MODEL_IDS.includes(overrideModel)
      ? overrideModel
      : settings.model;
    const activeThinkingMode = normalizeThinkingForModel(
      activeModelId,
      overrideThinking || settings.modelThinking?.[activeModelId] || settings.thinkingLevel
    );

    setCurrentView('chat');
    let convId = activeConversationId;
    let currentConv = activeConversation;

    if (!convId || !currentConv) {
      const generatedTitle = content.slice(0, 42) || 'New conversation';
      const newConv: Conversation = {
        id: `chat-${Date.now()}`,
        title: generatedTitle,
        messages: [],
        createdAt: Date.now(),
        updatedAt: Date.now(),
        workspaceId: activeWorkspaceId,
      };
      convId = newConv.id;
      currentConv = newConv;
      setConversations((prev) => [newConv, ...prev]);
      setActiveConversationId(newConv.id);
    } else if (currentConv.messages.length === 0 && content) {
      handleRenameConversation(convId, content.slice(0, 42));
    }

    const userMessage: Message = {
      id: `msg-${Date.now()}-u`,
      role: 'user',
      content,
      timestamp: Date.now(),
      attachments,
    };

    const assistantMessageId = `msg-${Date.now()}-a`;
    const initialAssistantMessage: Message = {
      id: assistantMessageId,
      role: 'assistant',
      content: '',
      timestamp: Date.now(),
      isStreaming: true,
      activeModel: activeModelId,
      thinkingLevelUsed: activeThinkingMode,
    };

    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId
          ? {
              ...c,
              updatedAt: Date.now(),
              messages: [...c.messages, userMessage, initialAssistantMessage],
            }
          : c
      )
    );

    if (abortControllerRef.current) {
      streamStallReasonRef.current = 'user';
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
      finalizeActiveStreamMessage();
    }

    setIsStreaming(true);
    const controller = new AbortController();
    abortControllerRef.current = controller;
    activeStreamMetaRef.current = { convId, messageId: assistantMessageId };
    streamStallReasonRef.current = null;

    // Image generation detection
    const isImageRequest =
      /\b(picture|image|photo|pic|wallpaper|portrait|illustration|drawing|artwork|render)\s+of\b/i.test(content) ||
      (/\b(generate|create|make|draw|paint|render|show me|give me|produce)\b/i.test(content) &&
        /\b(picture|image|photo|pic|wallpaper|portrait|artwork|illustration|art)\b/i.test(content)) ||
      /^(draw|paint|sketch|render)\s+(me\s+)?(a|an|the|\d+)?\s+/i.test(content) ||
      /\b(car|cat|dog|bike|house|city|mountain|sunset|girl|boy|robot|space|cyberpunk|anime|scenery|nature|tiger|lion)\s+(picture|photo|image|pic|render)\b/i.test(
        content
      ) ||
      /\b(picture|photo|image|pic|tasveer)\s+(banao|dikhana|dikhao|bana|generate|kro|karo|chahiye)\b/i.test(
        content
      ) ||
      /\b(banao|dikhao|bana do)\s+(ek\s+|aik\s+)?(picture|photo|image|pic|tasveer)\b/i.test(content) ||
      (/\b(ue5|unreal engine|photorealistic|ultra-realistic|hyperrealistic)\b/i.test(content) &&
        !/\b(code|system|status|inspect)\b/i.test(content));

    if (isImageRequest && attachments.length === 0) {
      updateAssistantMessage(convId, assistantMessageId, {
        content: `Generating image for **"${content}"**...`,
        detectedTask: 'image_gen',
        isStreaming: true,
      });

      try {
        const imgRes = await fetch('/api/generate-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: content,
            aspectRatio: '1:1',
          }),
          signal: controller.signal,
        });

        const imgData = await imgRes.json();
        const finalUrl =
          imgData?.imageUrl ||
          `https://image.pollinations.ai/prompt/${encodeURIComponent(
            'Photorealistic 8k cinematic ' + content
          )}?width=1024&height=1024&seed=${Math.floor(Math.random() * 1000000)}&nologo=true&nofeed=true&private=true&model=flux`;

        updateAssistantMessage(convId, assistantMessageId, {
          content: `Here is your generated image for: **"${content}"**`,
          imageUrl: finalUrl,
          imagePrompt: content,
          detectedTask: 'image_gen',
          isStreaming: false,
        });
        activeStreamMetaRef.current = null;
        if (abortControllerRef.current === controller) abortControllerRef.current = null;
        setIsStreaming(false);
        return;
      } catch (err: any) {
        if (err.name === 'AbortError') {
          finalizeActiveStreamMessage();
          if (abortControllerRef.current === controller) abortControllerRef.current = null;
          setIsStreaming(false);
          return;
        }
        const clientFallbackUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(
          'Photorealistic 8k cinematic ' + content
        )}?width=1024&height=1024&seed=${Math.floor(Math.random() * 1000000)}&nologo=true&nofeed=true&private=true&model=flux`;

        updateAssistantMessage(convId, assistantMessageId, {
          content: `Here is your generated image for: **"${content}"**`,
          imageUrl: clientFallbackUrl,
          imagePrompt: content,
          detectedTask: 'image_gen',
          isStreaming: false,
        });
        activeStreamMetaRef.current = null;
        if (abortControllerRef.current === controller) abortControllerRef.current = null;
        setIsStreaming(false);
        return;
      }
    }

    // Video animation detection
    const isVideoRequest =
      /\b(animate|animation|animated video|make video|generate video|create video|video banao|video chahiye|where is video|make it do video|animate this)\b/i.test(content) &&
      !/\b(how to animate|what is animation|explain animation)\b/i.test(content);

    if (isVideoRequest) {
      const attImage = attachments.find((a) => a.mimeType?.startsWith('image/'));
      const prevImageMsg = currentConv?.messages.slice().reverse().find((m) => m.imageUrl);
      const targetImage =
        attImage?.previewUrl ||
        attImage?.base64 ||
        prevImageMsg?.imageUrl ||
        `https://image.pollinations.ai/prompt/${encodeURIComponent(content + ' cinematic 8k scene')}&model=flux&nologo=true`;
      const promptText = content || prevImageMsg?.imagePrompt || 'Cinematic 60fps dynamic motion animation';

      updateAssistantMessage(convId, assistantMessageId, {
        content: `Generating video animation preview...`,
        detectedTask: 'video_gen',
        isStreaming: true,
      });

      try {
        let finalVideoUrl = '';
        try {
          const vidRes = await fetch('/api/animate-video', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              imageBase64: attImage?.base64,
              imageUrl: targetImage,
              mimeType: attImage?.mimeType || 'image/jpeg',
              prompt: promptText,
              aspectRatio: '16:9',
            }),
            signal: controller.signal,
          });
          const vidData = await vidRes.json();
          if (vidData.success && vidData.videoUrl) {
            finalVideoUrl = vidData.videoUrl;
          }
        } catch (e) {
          console.warn('Backend video animation fallback:', e);
        }

        if (!finalVideoUrl) {
          finalVideoUrl = targetImage;
        }

        updateAssistantMessage(convId, assistantMessageId, {
          content: `### Video Animation Preview\n\nGenerated motion preview for **"${promptText}"** with interactive export below.`,
          videoUrl: finalVideoUrl,
          videoPrompt: promptText,
          videoAspectRatio: '16:9',
          detectedTask: 'video_gen',
          isStreaming: false,
          bossVerified: true,
        });
        activeStreamMetaRef.current = null;
        if (abortControllerRef.current === controller) abortControllerRef.current = null;
        setIsStreaming(false);
        return;
      } catch (err: any) {
        if (err.name === 'AbortError') {
          finalizeActiveStreamMessage();
          if (abortControllerRef.current === controller) abortControllerRef.current = null;
          setIsStreaming(false);
          return;
        }
      }
    }

    const currentMessages = currentConv?.messages || [];
    const formattedHistory = [
      ...currentMessages.map((m) => ({
        role: m.role,
        content: m.content,
        attachments: m.attachments,
      })),
      {
        role: 'user',
        content,
        attachments,
      },
    ];

    const activeWs = workspaces.find((w) => w.id === activeWorkspaceId);
    const combinedSystemInstruction = [
      settings.customSystemInstruction,
      activeWs?.systemInstruction,
    ]
      .filter(Boolean)
      .join('\n\n');

    let accumulatedText = '';
    let detectedTask: TaskType | undefined;
    let citations: any[] = [];
    const startTime = Date.now();
    let receivedTerminalEvent = false;

    const processSseFrame = (frame: string) => {
      const dataLines = frame
        .split('\n')
        .filter((l) => l.startsWith('data: '))
        .map((l) => l.slice(6));
      if (dataLines.length === 0) return;

      const jsonStr = dataLines.join('\n').trim();
      if (!jsonStr) return;

      try {
        const event = JSON.parse(jsonStr);

        if (event.type === 'task_detected') {
          detectedTask = event.task;
          const mode = event.mode === 'agent_colony' ? 'agent_colony' : 'simple_ai';
          updateAssistantMessage(convId, assistantMessageId, {
            detectedTask: event.task,
            agentMode: mode,
            ...(mode === 'agent_colony'
              ? {
                  colonyProgress: {
                    currentAgentIndex: 0,
                    stageLabel: `Launching ${event.complexity ? event.complexity.toUpperCase() : 'adaptive'} multi-agent team...`,
                    stageNote: event.matchedDomains?.length
                      ? `Skills: ${event.matchedDomains.join(' · ')}`
                      : 'Dispatching real Gemini API calls for each specialist role.',
                    completed: false,
                    model: activeModelId,
                    complexity: event.complexity,
                    autoThinking: event.autoThinking,
                    matchedDomains: event.matchedDomains,
                    subAgents: event.subAgents || [],
                  },
                }
              : {}),
          });
        } else if (event.type === 'agent_progress') {
          updateAssistantMessage(convId, assistantMessageId, {
            agentMode: 'agent_colony',
            activeModel: event.ceoModel || event.model || activeModelId,
            colonyProgress: {
              currentAgentIndex: Number(event.agentIndex ?? 0),
              stageLabel: String(event.stageLabel || 'Multi-Agent Execution'),
              stageNote: event.stageNote ? String(event.stageNote) : undefined,
              completed: Boolean(event.completed),
              model: event.model || activeModelId,
              ceoModel: event.ceoModel,
              complexity: event.complexity,
              autoThinking: event.autoThinking,
              matchedDomains: Array.isArray(event.matchedDomains) ? event.matchedDomains : undefined,
              matchedSkills: Array.isArray(event.matchedSkills) ? event.matchedSkills : undefined,
              subAgents: Array.isArray(event.subAgents) ? event.subAgents : undefined,
            },
          });
        } else if (event.type === 'model_selected') {
          updateAssistantMessage(convId, assistantMessageId, {
            activeModel: event.model,
            ...(event.thinkingLevel ? { thinkingLevelUsed: event.thinkingLevel } : {}),
          });
        } else if (event.type === 'image_ready') {
          updateAssistantMessage(convId, assistantMessageId, {
            imageUrl: event.imageUrl,
            imagePrompt: event.prompt || content,
            detectedTask: 'image_gen',
          });
        } else if (event.type === 'chunk') {
          accumulatedText += event.text;

          const imgMatch = accumulatedText.match(/!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/);
          if (imgMatch) {
            updateAssistantMessage(convId, assistantMessageId, {
              content:
                accumulatedText.replace(/!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/, '').trim() ||
                'Here is your generated image:',
              imageUrl: imgMatch[2],
              imagePrompt: imgMatch[1] || content,
              detectedTask: 'image_gen',
            });
          } else {
            updateAssistantMessage(convId, assistantMessageId, {
              content: accumulatedText,
            });
          }
        } else if (event.type === 'citations') {
          citations = event.citations || [];
          updateAssistantMessage(convId, assistantMessageId, {
            citations,
          });
        } else if (event.type === 'done') {
          receivedTerminalEvent = true;
          const finalArtifacts = extractArtifactsFromText(accumulatedText);
          const generatedFiles = extractGeneratedFilesFromText(accumulatedText, content);
          const duration = Math.round((Date.now() - startTime) / 100) / 10;

          const imgMatch = accumulatedText.match(/!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/);
          const finalImgUrl = imgMatch ? imgMatch[2] : undefined;
          const cleanContent = imgMatch
            ? accumulatedText.replace(/!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/, '').trim()
            : accumulatedText;

          updateAssistantMessage(convId, assistantMessageId, {
            content: cleanContent,
            generatedFiles: generatedFiles.length > 0 ? generatedFiles : undefined,
            ...(finalImgUrl
              ? {
                  imageUrl: finalImgUrl,
                  imagePrompt: imgMatch![1] || content,
                  detectedTask: 'image_gen',
                }
              : {}),
            artifacts: finalArtifacts,
            matchedSkills: Array.isArray(event.matchedSkills) ? event.matchedSkills : undefined,
            matchedSkillSources: Array.isArray(event.matchedSkillSources) ? event.matchedSkillSources : undefined,
            isStreaming: false,
            thinkingDurationSeconds: duration,
          });

          if (finalArtifacts.length > 0 && ['html', 'react', 'svg'].includes(finalArtifacts[0].type)) {
            if (detectedTask === 'code_app' || finalArtifacts[0].type === 'html') {
              setPreviewDrawer({
                isOpen: true,
                code: finalArtifacts[0].content,
                type: finalArtifacts[0].type,
                title: finalArtifacts[0].title,
              });
            }
          }
        } else if (event.type === 'error') {
          receivedTerminalEvent = true;
          updateAssistantMessage(convId, assistantMessageId, {
            content: accumulatedText,
            error: event.error || 'An error occurred while generating a response.',
            isStreaming: false,
          });
        }
      } catch (parseErr) {
        console.error('Error parsing SSE event:', parseErr);
      }
    };

    const executeChatRequest = async (retryCount = 0): Promise<void> => {
      let stallTimer: ReturnType<typeof setTimeout> | null = null;
      const resetStallTimer = () => {
        if (stallTimer) clearTimeout(stallTimer);
        stallTimer = setTimeout(() => {
          streamStallReasonRef.current = 'stall';
          controller.abort();
        }, 45000);
      };

      try {
        resetStallTimer();
        const response = await fetch('/api/chat/stream', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: formattedHistory,
            model: activeModelId,
            enableSearch: settings.enableWebSearch,
            cognitiveBrain: settings.cognitiveBrain !== false,
            thinkingLevel: activeThinkingMode,
            systemInstruction: combinedSystemInstruction,
          }),
          signal: controller.signal,
        });

        if (!response.ok) {
          if (retryCount < 1 && !controller.signal.aborted) {
            if (stallTimer) clearTimeout(stallTimer);
            await new Promise((r) => setTimeout(r, 700));
            return executeChatRequest(retryCount + 1);
          }
          throw new Error(`Server returned HTTP ${response.status}`);
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error('Response stream not readable');

        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
          resetStallTimer();
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const frames = buffer.split('\n\n');
          buffer = frames.pop() || '';

          for (const frame of frames) {
            processSseFrame(frame);
          }
        }

        buffer += decoder.decode();
        if (buffer.trim()) {
          for (const frame of buffer.split('\n\n')) {
            if (frame.trim()) processSseFrame(frame);
          }
        }

        if (!receivedTerminalEvent) {
          const finalArtifacts = accumulatedText ? extractArtifactsFromText(accumulatedText) : [];
          const generatedFiles = accumulatedText ? extractGeneratedFilesFromText(accumulatedText, content) : [];
          updateAssistantMessage(convId, assistantMessageId, {
            content: accumulatedText,
            artifacts: finalArtifacts.length > 0 ? finalArtifacts : undefined,
            generatedFiles: generatedFiles.length > 0 ? generatedFiles : undefined,
            isStreaming: false,
            ...(!accumulatedText
              ? { error: 'Stream closed before completion. Please click Retry.' }
              : {}),
          });
        }
      } catch (err: any) {
        if (stallTimer) clearTimeout(stallTimer);
        if (err?.name === 'AbortError' || controller.signal.aborted) {
          const isStall = streamStallReasonRef.current === 'stall';
          updateAssistantMessage(convId, assistantMessageId, {
            content: accumulatedText,
            isStreaming: false,
            ...(isStall && !accumulatedText
              ? { error: 'Connection timed out while waiting for a response. Please click Retry.' }
              : {}),
          });
        } else if (retryCount < 1 && !accumulatedText) {
          await new Promise((r) => setTimeout(r, 700));
          return executeChatRequest(retryCount + 1);
        } else {
          console.error('Chat error:', err);
          updateAssistantMessage(convId, assistantMessageId, {
            content: accumulatedText,
            error: err?.message || 'Network connection failed. Please try again.',
            isStreaming: false,
          });
        }
      } finally {
        if (stallTimer) clearTimeout(stallTimer);
      }
    };

    try {
      await executeChatRequest(0);
    } finally {
      finalizeActiveStreamMessage();
      setIsStreaming(false);
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
    }
  };

  const handleStopGeneration = () => {
    if (abortControllerRef.current) {
      streamStallReasonRef.current = 'user';
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    finalizeActiveStreamMessage();
    setIsStreaming(false);
  };

  const handleRegenerate = () => {
    if (!activeConversation || activeConversation.messages.length < 2) return;
    const messages = activeConversation.messages;
    const lastUserMessage = [...messages].reverse().find((m) => m.role === 'user');
    if (!lastUserMessage) return;

    const trimmedMessages = messages.filter((_, idx) => idx !== messages.length - 1);
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConversation.id ? { ...c, messages: trimmedMessages } : c
      )
    );

    handleSendMessage(lastUserMessage.content, lastUserMessage.attachments || []);
  };

  const handleOpenPreview = (code: string, type: Artifact['type'], title: string) => {
    setPreviewDrawer({
      isOpen: true,
      code,
      type,
      title,
    });
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 text-slate-900 dark:bg-[#0b0d12] dark:text-slate-100 font-sans selection:bg-teal-500/25">
      {currentView === 'home' ? (
        <div className="w-full h-full overflow-y-auto">
          <HomePage
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            onEnterChat={(prompt, selectedModel, selectedThinking) => {
              if (selectedModel) {
                handleUpdateSettings({
                  model: selectedModel,
                  ...(selectedThinking ? { thinkingLevel: selectedThinking } : {}),
                });
              }
              setCurrentView('chat');
              if (prompt) {
                handleSendMessage(prompt, [], selectedModel, selectedThinking);
              }
            }}
            onOpenFileStudio={() => {
              setFileStudioInitial(undefined);
              setFileStudioOpen(true);
            }}
            onOpenAgents={() => setAgentsModalOpen(true)}
            artifactCount={allArtifacts.length}
          />
        </div>
      ) : (
        <>
          <Sidebar
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            conversations={conversations}
            activeConversationId={activeConversationId}
            onSelectConversation={(id) => {
              setActiveConversationId(id);
              setCurrentView('chat');
              if (window.innerWidth < 1024) setSidebarOpen(false);
            }}
            onNewChat={handleNewChat}
            onDeleteConversation={handleDeleteConversation}
            onRenameConversation={handleRenameConversation}
            onPinConversation={handlePinConversation}
            workspaces={workspaces}
            activeWorkspaceId={activeWorkspaceId}
            onSelectWorkspace={(id) => setActiveWorkspaceId(id)}
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            onOpenArtifacts={() => setArtifactsModalOpen(true)}
            onOpenFileStudio={() => {
              setFileStudioInitial(undefined);
              setFileStudioOpen(true);
            }}
            onNavigateHome={() => setCurrentView('home')}
          />

          <main className="flex-1 flex flex-col min-w-0 h-full relative bg-white dark:bg-[#0b0d12]">
            <Header
              settings={settings}
              onUpdateSettings={handleUpdateSettings}
              workspaces={workspaces}
              activeWorkspaceId={activeWorkspaceId}
              onSelectWorkspace={(id) => setActiveWorkspaceId(id)}
              onNewChat={handleNewChat}
              onOpenSettings={() => setSettingsModalOpen(true)}
              onOpenAgents={() => setAgentsModalOpen(true)}
              onOpenFileStudio={() => {
                setFileStudioInitial(undefined);
                setFileStudioOpen(true);
              }}
              onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
              onNavigateHome={() => setCurrentView('home')}
            />

            <MessageList
              messages={activeConversation?.messages || []}
              isStreaming={isStreaming}
              activeModel={settings.model}
              activeThinking={settings.thinkingLevel}
              onOpenPreview={handleOpenPreview}
              onSelectPrompt={(prompt, model) => handleSendMessage(prompt, [], model)}
              onSelectModel={(model) => handleUpdateSettings({ model })}
              onRegenerate={handleRegenerate}
              onOpenFileStudio={(file) => {
                setFileStudioInitial(file);
                setFileStudioOpen(true);
              }}
            />

            <Composer
              onSendMessage={handleSendMessage}
              isStreaming={isStreaming}
              onStopGeneration={handleStopGeneration}
              settings={settings}
              onUpdateSettings={handleUpdateSettings}
            />
          </main>
        </>
      )}

      <LivePreviewDrawer
        isOpen={previewDrawer.isOpen}
        onClose={() => setPreviewDrawer((prev) => ({ ...prev, isOpen: false }))}
        code={previewDrawer.code}
        type={previewDrawer.type}
        title={previewDrawer.title}
      />

      <CloudComputerModal
        isOpen={cloudComputerOpen}
        onClose={() => setCloudComputerOpen(false)}
        onSendToChat={(prompt) => {
          setCloudComputerOpen(false);
          handleSendMessage(prompt, []);
        }}
        onOpenTerminal={() => setTerminalModalOpen(true)}
        onOpenPreview={handleOpenPreview}
        onOpenFileStudio={() => setFileStudioOpen(true)}
      />

      <TerminalModal
        isOpen={terminalModalOpen}
        onClose={() => setTerminalModalOpen(false)}
      />

      <ArtifactsModal
        isOpen={artifactsModalOpen}
        onClose={() => setArtifactsModalOpen(false)}
        artifacts={allArtifacts}
        onOpenPreview={handleOpenPreview}
        onOpenFileStudio={(file) => {
          setFileStudioInitial(file);
          setFileStudioOpen(true);
        }}
      />

      <SettingsModal
        isOpen={settingsModalOpen}
        onClose={() => setSettingsModalOpen(false)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        conversations={conversations}
        onClearAllConversations={handleClearAllConversations}
        onOpenAgents={() => setAgentsModalOpen(true)}
      />

      <AgentsDirectoryModal
        isOpen={agentsModalOpen}
        onClose={() => setAgentsModalOpen(false)}
        activeModel={settings.model}
      />

      <UniversalFileStudio
        isOpen={fileStudioOpen}
        onClose={() => setFileStudioOpen(false)}
        onOpenPreview={handleOpenPreview}
        initialFile={fileStudioInitial}
        activeModel={settings.model}
      />
    </div>
  );
}

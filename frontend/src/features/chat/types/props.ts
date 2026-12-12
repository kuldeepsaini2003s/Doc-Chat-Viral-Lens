import type {
  AttachedDocument,
  ChatMessage,
  Citation,
} from "@/features/chat/schemas/chatSchemas";

export type AskInput = {
  query: string;
  conversationId?: string;
};

export type UploadInput = {
  file: File;
  conversationId?: string;
  onProgress?: (percent: number) => void;
};

export type UploadState = {
  isUploading: boolean;
  percent: number;
  justFinished: string | null;
};

export type UseChatOptions = {
  conversationId: string | null;
  onConversationCreated: (id: string) => void;
};

export type ChatProps = {
  conversationId: string | null;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  onConversationCreated: (id: string) => void;
};

export type SidebarProps = {
  isOpen: boolean;
  activeId: string | null;
  name: string;
  email: string;
  onClose: () => void;
  onSelect: (id: string | null) => void;
  onLogout: () => void;
};

export type ComposerProps = {
  value: string;
  isSending: boolean;
  upload: UploadState;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onAttach: (file: File) => void;
};

export type FilesPanelProps = {
  documents: AttachedDocument[];
  onDelete: (documentId: string) => void;
};

export type MessageBubbleProps = {
  message: ChatMessage;
};

export type CitationsProps = {
  citations: Citation[];
};

"use client";

import { useState } from "react";
import { useLocalPreference } from "@/shared/lib";
import { AuthForm, useAuth, useLogout } from "@/features/auth";
import { Chat, Sidebar } from "@/features/chat";

export default function Home() {
  const { user, isReady } = useAuth();
  const logout = useLogout();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isSidebarOpen, setSidebarOpen] = useLocalPreference("docchat.sidebar", true);

  if (!isReady) {
    return (
      <div className="flex min-h-screen items-center justify-center text-muted">Loading…</div>
    );
  }

  if (!user) {
    return <AuthForm />;
  }

  return (
    <main className="flex h-screen bg-panel">
      <Sidebar
        isOpen={isSidebarOpen}
        activeId={activeId}
        name={user.name}
        email={user.email}
        onClose={() => setSidebarOpen(false)}
        onSelect={setActiveId}
        onLogout={() => logout.mutate()}
      />

      <Chat
        key={activeId ?? "new"}
        conversationId={activeId}
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setSidebarOpen(!isSidebarOpen)}
        onConversationCreated={setActiveId}
      />
    </main>
  );
}

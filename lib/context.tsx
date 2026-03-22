'use client'

import { createContext, ReactNode, useContext, useMemo, useState } from 'react'
import { conversations as seedConversations, currentUser, defaultSettings, matches as seedMatches, users } from '@/lib/mock-data'
import { Conversation, SettingsState } from '@/lib/types'

interface AppContextValue {
  currentUser: typeof currentUser
  users: typeof users
  matches: typeof seedMatches
  conversations: Conversation[]
  activeChatId?: string
  settings: SettingsState
  setActiveChatId: (id?: string) => void
  toggleSetting: (key: keyof SettingsState) => void
  sendMessage: (conversationId: string, content: string) => void
}

const AppContext = createContext<AppContextValue | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [matches] = useState(seedMatches)
  const [conversations, setConversations] = useState(seedConversations)
  const [activeChatId, setActiveChatId] = useState<string | undefined>(seedConversations[0]?.id)
  const [settings, setSettings] = useState(defaultSettings)

  const value = useMemo<AppContextValue>(() => ({
    currentUser,
    users,
    matches,
    conversations,
    activeChatId,
    settings,
    setActiveChatId,
    toggleSetting: (key) => setSettings((prev) => ({ ...prev, [key]: !prev[key] })),
    sendMessage: (conversationId, content) => setConversations((prev) => prev.map((conversation) => conversation.id === conversationId ? {
      ...conversation,
      messages: [...conversation.messages, { id: `${conversationId}-${conversation.messages.length + 1}`, senderId: 'self', content, timestamp: 'Just now', type: 'text', read: true }],
    } : conversation)),
  }), [matches, conversations, activeChatId, settings])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used within AppProvider')
  return context
}

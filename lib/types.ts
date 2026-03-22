export type VerificationLevel = 'None' | 'Level 1' | 'Level 2' | 'Level 3' | 'Level 4'
export type SubscriptionTier = 'Free' | 'Premium' | 'Elite'

export interface User {
  id: string
  name: string
  age: number
  location: string
  distance: number
  bio: string
  photos: string[]
  interests: string[]
  prompts: { question: string; answer: string }[]
  verificationLevel: VerificationLevel
  compatibility: number
  online: boolean
  lastActive: string
  pronouns: string
  occupation: string
}

export interface Match {
  id: string
  userId: string
  matchedAt: string
  likedYou: boolean
  newMatch: boolean
}

export interface Message {
  id: string
  senderId: string
  content: string
  timestamp: string
  type: 'text' | 'voice' | 'image' | 'gif'
  read: boolean
}

export interface Conversation {
  id: string
  participantIds: string[]
  messages: Message[]
  archived?: boolean
}

export interface SafetyTip {
  title: string
  description: string
}

export interface SettingsState {
  darkMode: boolean
  showActiveStatus: boolean
  showDistance: boolean
  incognitoMode: boolean
  screenshotNotifications: boolean
  locationFuzzing: boolean
  notifications: Record<string, boolean>
  ageRange: [number, number]
  distance: number
}

import { Conversation, Match, SafetyTip, SettingsState, User } from '@/lib/types'

const avatar = (seed: string) => `https://api.dicebear.com/9.x/avataaars/svg?seed=${seed}`

export const users: User[] = [
  { id: 'u1', name: 'Maya', age: 27, location: 'Brooklyn, NY', distance: 3, bio: 'Ceramic artist, golden hour walker, and champion of cozy rooftop playlists.', photos: [avatar('Maya1'), avatar('Maya2'), avatar('Maya3')], interests: ['Pottery', 'Vinyl', 'Brunch'], prompts: [{ question: 'Perfect first date?', answer: 'Bookstore, espresso, sunset stroll.' }, { question: 'Green flag', answer: 'Kind to servers and curious about everything.' }], verificationLevel: 'Level 4', compatibility: 96, online: true, lastActive: 'Active now', pronouns: 'she/her', occupation: 'Artist' },
  { id: 'u2', name: 'Jordan', age: 29, location: 'Austin, TX', distance: 6, bio: 'Product designer who brings hot sauce recommendations everywhere.', photos: [avatar('Jordan1'), avatar('Jordan2')], interests: ['Design', 'Tacos', 'Climbing'], prompts: [{ question: 'Sunday ritual', answer: 'Farmer’s market and cold brew.' }, { question: 'Teach me about', answer: 'Your favorite niche obsession.' }], verificationLevel: 'Level 3', compatibility: 91, online: false, lastActive: '2h ago', pronouns: 'they/them', occupation: 'Product Designer' },
  { id: 'u3', name: 'Avery', age: 25, location: 'Seattle, WA', distance: 2, bio: 'Rainy hikes, watercolor postcards, and ramen rankings.', photos: [avatar('Avery1'), avatar('Avery2')], interests: ['Hiking', 'Ramen', 'Art'], prompts: [{ question: 'Best trip', answer: 'A train ride through the Alps.' }, { question: 'I’ll fall for you if', answer: 'You laugh at your own jokes.' }], verificationLevel: 'Level 2', compatibility: 89, online: true, lastActive: 'Active now', pronouns: 'she/they', occupation: 'Copywriter' },
  { id: 'u4', name: 'Leo', age: 31, location: 'Chicago, IL', distance: 8, bio: 'Architect by day, supper club host by night.', photos: [avatar('Leo1'), avatar('Leo2')], interests: ['Architecture', 'Cooking', 'Jazz'], prompts: [{ question: 'Hosting specialty', answer: 'Handmade pasta and playlists.' }, { question: 'Looking for', answer: 'Something intentional, light, and fun.' }], verificationLevel: 'Level 4', compatibility: 93, online: false, lastActive: '1d ago', pronouns: 'he/him', occupation: 'Architect' },
  { id: 'u5', name: 'Nia', age: 26, location: 'Los Angeles, CA', distance: 4, bio: 'Film editor, ocean swimmer, and finder of tiny taco spots.', photos: [avatar('Nia1'), avatar('Nia2')], interests: ['Film', 'Swimming', 'Food'], prompts: [{ question: 'Best way to flirt', answer: 'Share snacks and ask excellent questions.' }], verificationLevel: 'Level 1', compatibility: 84, online: true, lastActive: '5m ago', pronouns: 'she/her', occupation: 'Film Editor' },
  { id: 'u6', name: 'Sam', age: 30, location: 'Denver, CO', distance: 10, bio: 'Snowboard mornings, poetry nights, espresso always.', photos: [avatar('Sam1'), avatar('Sam2')], interests: ['Poetry', 'Snowboarding', 'Coffee'], prompts: [{ question: 'Dream escape', answer: 'Cabin with records and snowfall.' }], verificationLevel: 'Level 3', compatibility: 87, online: false, lastActive: '3h ago', pronouns: 'he/they', occupation: 'Teacher' },
  { id: 'u7', name: 'Priya', age: 28, location: 'San Francisco, CA', distance: 7, bio: 'Climate founder with a soft spot for mango sticky rice.', photos: [avatar('Priya1'), avatar('Priya2')], interests: ['Startups', 'Bouldering', 'Travel'], prompts: [{ question: 'Ideal partner', answer: 'Grounded, playful, and communicative.' }], verificationLevel: 'Level 4', compatibility: 94, online: true, lastActive: 'Active now', pronouns: 'she/her', occupation: 'Founder' },
  { id: 'u8', name: 'Eli', age: 27, location: 'Portland, OR', distance: 5, bio: 'Runs on indie concerts, ramen, and dog photos.', photos: [avatar('Eli1'), avatar('Eli2')], interests: ['Music', 'Dogs', 'Running'], prompts: [{ question: 'I’ll brag about', answer: 'My spontaneous weekend plans.' }], verificationLevel: 'Level 2', compatibility: 82, online: false, lastActive: '45m ago', pronouns: 'he/him', occupation: 'Engineer' },
  { id: 'u9', name: 'Cam', age: 24, location: 'Atlanta, GA', distance: 9, bio: 'Photographer who loves street fairs and neon diners.', photos: [avatar('Cam1'), avatar('Cam2')], interests: ['Photography', 'Street Food', 'Museums'], prompts: [{ question: 'Favorite city', answer: 'Lisbon for the light alone.' }], verificationLevel: 'Level 3', compatibility: 86, online: true, lastActive: '12m ago', pronouns: 'they/she', occupation: 'Photographer' },
  { id: 'u10', name: 'Noah', age: 32, location: 'Boston, MA', distance: 11, bio: 'Doctor-in-training with elite sandwich opinions.', photos: [avatar('Noah1'), avatar('Noah2')], interests: ['Medicine', 'Cooking', 'Museums'], prompts: [{ question: 'Love language', answer: 'Thoughtful plans and tiny surprises.' }], verificationLevel: 'Level 4', compatibility: 90, online: false, lastActive: '1h ago', pronouns: 'he/him', occupation: 'Resident' },
  { id: 'u11', name: 'Harper', age: 29, location: 'Miami, FL', distance: 12, bio: 'Yoga teacher with a passport full of beach towns.', photos: [avatar('Harper1'), avatar('Harper2')], interests: ['Yoga', 'Travel', 'Wellness'], prompts: [{ question: 'Reset button', answer: 'Phone off, long walk, ocean air.' }], verificationLevel: 'Level 1', compatibility: 80, online: true, lastActive: '9m ago', pronouns: 'she/her', occupation: 'Yoga Teacher' },
  { id: 'u12', name: 'Quinn', age: 28, location: 'Nashville, TN', distance: 14, bio: 'Songwriter with a weakness for late-night pancakes.', photos: [avatar('Quinn1'), avatar('Quinn2')], interests: ['Music', 'Baking', 'Road Trips'], prompts: [{ question: 'Ask me about', answer: 'My best concert stories.' }], verificationLevel: 'Level 2', compatibility: 88, online: false, lastActive: '6h ago', pronouns: 'they/them', occupation: 'Songwriter' },
]

export const currentUser: User = {
  id: 'self', name: 'You', age: 28, location: 'New York, NY', distance: 0, bio: 'Designing a life full of warm dinners, ambitious ideas, and playful chemistry.', photos: [avatar('You1'), avatar('You2')], interests: ['Design', 'Pilates', 'Travel', 'Coffee'], prompts: [{ question: 'Ideal Sunday', answer: 'Pilates, pastries, and planning a spontaneous getaway.' }], verificationLevel: 'Level 3', compatibility: 100, online: true, lastActive: 'Active now', pronouns: 'she/her', occupation: 'Creative Strategist'
}

export const matches: Match[] = users.slice(0, 8).map((user, index) => ({ id: `m${index + 1}`, userId: user.id, matchedAt: `${index + 1}d ago`, likedYou: index % 2 === 0, newMatch: index < 3 }))

export const conversations: Conversation[] = [
  { id: 'c1', participantIds: ['self', 'u1'], messages: [
    { id: 'msg1', senderId: 'u1', content: 'Your pottery date idea sounds elite.', timestamp: '9:02 AM', type: 'text', read: true },
    { id: 'msg2', senderId: 'self', content: 'Only if we also judge espresso together ☕️', timestamp: '9:04 AM', type: 'text', read: true },
    { id: 'msg3', senderId: 'u1', content: 'Deal. Thursday night?', timestamp: '9:05 AM', type: 'text', read: false },
  ]},
  { id: 'c2', participantIds: ['self', 'u7'], messages: [
    { id: 'msg4', senderId: 'u7', content: 'Video date after work tomorrow?', timestamp: 'Yesterday', type: 'text', read: true },
    { id: 'msg5', senderId: 'self', content: 'Yes — send me your best safety-first icebreaker.', timestamp: 'Yesterday', type: 'text', read: true },
  ]},
  { id: 'c3', participantIds: ['self', 'u4'], messages: [
    { id: 'msg6', senderId: 'u4', content: 'I made a jazz playlist for our imaginary dinner party.', timestamp: 'Mon', type: 'text', read: false },
  ], archived: true },
]

export const safetyTips: SafetyTip[] = [
  { title: 'Verify before meeting', description: 'Favor fully verified profiles and keep first meetups public.' },
  { title: 'Use date check-ins', description: 'Set a timer and share plans with a trusted friend.' },
  { title: 'Trust your instincts', description: 'If a conversation feels off, exit early and report silently.' },
]

export const defaultSettings: SettingsState = {
  darkMode: false,
  showActiveStatus: true,
  showDistance: true,
  incognitoMode: false,
  screenshotNotifications: true,
  locationFuzzing: true,
  notifications: { matches: true, messages: true, likes: true, safety: true },
  ageRange: [24, 35],
  distance: 25,
}

export const EMOTION_ORDER = ['alegria', 'enojo', 'tristeza']

export const EMOTIONS = {
  alegria: {
    id: 'alegria',
    label: 'Alegría',
    emoji: '😊',
    description: 'Entusiasmo y positividad',
    color: '#fce300',
    barClass: 'bg-joy',
    textClass: 'text-joy',
    softBgClass: 'bg-joy/10',
    borderClass: 'border-joy/40',
  },
  enojo: {
    id: 'enojo',
    label: 'Enojo',
    emoji: '😠',
    description: 'Frustración e irritación',
    color: '#e5484d',
    barClass: 'bg-anger',
    textClass: 'text-anger',
    softBgClass: 'bg-anger/10',
    borderClass: 'border-anger/40',
  },
  tristeza: {
    id: 'tristeza',
    label: 'Tristeza',
    emoji: '😢',
    description: 'Melancolía y desánimo',
    color: '#6b9bd1',
    barClass: 'bg-sadness',
    textClass: 'text-sadness',
    softBgClass: 'bg-sadness/10',
    borderClass: 'border-sadness/40',
  },
}

export const EMOTION_LIST = EMOTION_ORDER.map((id) => EMOTIONS[id])

export function getEmotion(id) {
  return EMOTIONS[id] ?? null
}

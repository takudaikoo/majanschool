import { DailySchedule, SlotStatus, TimeSlot, PlayerLevel } from './types';

export const APP_NAME = "ひだまり健康麻雀";
export const PRICE_PER_SESSION = 1100;
export const PHONE_NUMBER = "03-1234-5678";

// Level Definitions
export const PLAYER_LEVELS: { id: PlayerLevel; icon: string; label: string; description: string; color: string }[] = [
  { 
    id: 'cherry', 
    icon: '🌸', 
    label: '入門（さくら）', 
    description: '麻雀牌に一切触ったことがない方。基本のキから教えます。',
    color: 'bg-pink-50 border-pink-200 text-pink-700'
  },
  { 
    id: 'sunflower', 
    icon: '🌻', 
    label: '初級（ひまわり）', 
    description: 'ゲーム等で遊んだことがある方。リアルな麻雀に慣れましょう。',
    color: 'bg-yellow-50 border-yellow-200 text-yellow-700'
  },
  { 
    id: 'rose', 
    icon: '🌹', 
    label: '中級（ばら）', 
    description: '役や点数計算が不安な方。実戦形式でしっかり学びます。',
    color: 'bg-rose-50 border-rose-200 text-rose-700'
  },
];

// Helper to format dates nicely in Japanese
export const formatDateJP = (date: Date): string => {
  const days = ['日', '月', '火', '水', '木', '金', '土'];
  return `${date.getMonth() + 1}月${date.getDate()}日 (${days[date.getDay()]})`;
};

// Generate mock schedule data for the next 14 days
export const generateMockSchedule = (): DailySchedule[] => {
  const schedule: DailySchedule[] = [];
  const today = new Date();

  for (let i = 0; i < 14; i++) {
    const currentDate = new Date(today);
    currentDate.setDate(today.getDate() + i);
    
    // Skip Sundays for this business example
    if (currentDate.getDay() === 0) continue;

    // Instructor comes on Tuesdays (2) and Fridays (5)
    const isInstructorDay = currentDate.getDay() === 2 || currentDate.getDay() === 5;

    const slots: TimeSlot[] = [
      {
        id: `slot-${i}-1`,
        startTime: "09:00",
        endTime: "11:00",
        currentParticipants: Math.floor(Math.random() * 5), // 0-4
        maxParticipants: 4,
        hasInstructor: isInstructorDay,
        status: SlotStatus.OPEN
      },
      {
        id: `slot-${i}-2`,
        startTime: "11:00",
        endTime: "13:00",
        currentParticipants: Math.floor(Math.random() * 5),
        maxParticipants: 4,
        hasInstructor: isInstructorDay,
        status: SlotStatus.OPEN
      },
      {
        id: `slot-${i}-3`,
        startTime: "13:00",
        endTime: "15:00",
        currentParticipants: Math.floor(Math.random() * 5),
        maxParticipants: 4,
        hasInstructor: isInstructorDay,
        status: SlotStatus.OPEN
      },
      {
        id: `slot-${i}-4`,
        startTime: "15:00",
        endTime: "17:00",
        currentParticipants: Math.floor(Math.random() * 5),
        maxParticipants: 4,
        hasInstructor: isInstructorDay,
        status: SlotStatus.OPEN
      },
    ];

    // Determine status based on participants
    slots.forEach(slot => {
      if (slot.currentParticipants >= slot.maxParticipants) {
        slot.status = SlotStatus.FULL;
        slot.currentParticipants = 4;
      } else if (slot.currentParticipants === 3) {
        slot.status = SlotStatus.OPEN; // Just 1 more!
      } else if (slot.currentParticipants === 4) {
        slot.status = SlotStatus.CONFIRMED;
      } else {
        slot.status = SlotStatus.OPEN;
      }
    });

    schedule.push({
      date: currentDate,
      slots: slots
    });
  }
  return schedule;
};
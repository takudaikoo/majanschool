import React, { useState, useEffect } from 'react';
import { generateMockSchedule } from '../constants';
import { DailySchedule, TimeSlot } from '../types';
import { formatDateJP } from '../constants';
import { Users, Clock, Calendar, ChevronRight } from 'lucide-react';
import { BookingModal } from './BookingModal';

export const Schedule: React.FC = () => {
  const [schedules, setSchedules] = useState<DailySchedule[]>([]);
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setSchedules(generateMockSchedule());
  }, []);

  const handleBook = (slot: TimeSlot) => {
    setSelectedSlot(slot);
    setIsModalOpen(true);
  };

  if (schedules.length === 0) return <div className="p-8 text-center">読み込み中...</div>;

  const currentSchedule = schedules[selectedDateIndex];

  return (
    <div id="schedule" className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <span className="inline-block py-1 px-3 rounded-full bg-primary-100 text-primary-700 font-bold mb-4">
            予約・スケジュール
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-6">
            開催スケジュール
          </h2>
          <p className="text-stone-600 text-lg max-w-2xl mx-auto">
            4人集まったら開催決定！お一人様でも気軽にご予約いただけます。<br />
            <span className="text-primary-600 font-bold">ピンクの日</span>は先生が優しく教えてくれます。
          </p>
        </div>

        {/* Date Selector */}
        <div className="flex overflow-x-auto gap-3 pb-6 mb-6 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
          {schedules.map((schedule, index) => {
            const isSelected = index === selectedDateIndex;
            const hasInstructor = schedule.slots.some(s => s.hasInstructor);
            
            return (
              <button
                key={index}
                onClick={() => setSelectedDateIndex(index)}
                className={`
                  flex-shrink-0 flex flex-col items-center justify-center
                  w-20 h-24 rounded-2xl border-2 transition-all duration-300
                  ${isSelected 
                    ? 'border-primary-500 bg-primary-50 shadow-md scale-105 z-10' 
                    : 'border-stone-200 bg-white text-stone-500 hover:border-primary-200'}
                `}
              >
                <span className={`text-sm font-bold mb-1 ${isSelected ? 'text-primary-600' : 'text-stone-400'}`}>
                  {schedule.date.getMonth() + 1}/{schedule.date.getDate()}
                </span>
                <span className={`text-xl font-bold ${isSelected ? 'text-stone-800' : 'text-stone-600'}`}>
                  {['日','月','火','水','木','金','土'][schedule.date.getDay()]}
                </span>
                {hasInstructor && (
                  <span className="mt-1 text-[10px] bg-primary-100 text-primary-700 px-1.5 rounded-full font-bold">
                    先生
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Slots List */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-stone-700 border-b pb-2 mb-4">
            {formatDateJP(currentSchedule.date)} の空き状況
          </h3>

          {currentSchedule.slots.map((slot) => {
            const isFull = slot.currentParticipants >= slot.maxParticipants;
            const remaining = slot.maxParticipants - slot.currentParticipants;
            const isConfirmed = slot.currentParticipants === 4;
            
            return (
              <div 
                key={slot.id}
                className={`
                  relative rounded-2xl p-5 border-2 transition-all
                  ${isFull 
                    ? 'bg-stone-50 border-stone-100 opacity-80' 
                    : 'bg-white border-stone-200 hover:border-primary-300 shadow-sm hover:shadow-md'}
                `}
              >
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  
                  {/* Time & Badge */}
                  <div className="flex items-center gap-4">
                    <div className="bg-primary-50 text-primary-800 rounded-xl px-4 py-2 font-bold text-xl flex flex-col items-center min-w-[100px]">
                      <span>{slot.startTime}</span>
                      <span className="text-xs text-primary-400 rotate-90 w-3 h-3 block my-[-2px] ml-1">➜</span>
                      <span>{slot.endTime}</span>
                    </div>
                    <div>
                      {slot.hasInstructor && (
                        <span className="inline-block bg-accent-100 text-accent-700 text-xs px-2 py-1 rounded-full font-bold mb-1">
                          ★ 先生がいます
                        </span>
                      )}
                      <div className="flex items-center gap-2 text-stone-600">
                        <Users size={18} />
                        <span className="font-bold">
                          現在 {slot.currentParticipants}名
                          <span className="text-sm font-normal text-stone-400 ml-1">
                            / 定員4名
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Status & Action */}
                  <div className="flex items-center justify-between w-full md:w-auto gap-4">
                    <div className="text-right flex-1 md:text-left">
                      {isFull ? (
                        <span className="text-red-500 font-bold">満員</span>
                      ) : isConfirmed ? (
                        <span className="text-green-600 font-bold">開催決定！</span>
                      ) : (
                        <span className="text-primary-600 font-bold">
                          あと<span className="text-2xl">{remaining}</span>人で開催
                        </span>
                      )}
                    </div>
                    
                    <button
                      onClick={() => !isFull && handleBook(slot)}
                      disabled={isFull}
                      className={`
                        px-6 py-3 rounded-full font-bold text-sm md:text-base flex items-center gap-1
                        ${isFull 
                          ? 'bg-stone-200 text-stone-400 cursor-not-allowed' 
                          : 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-200'}
                      `}
                    >
                      {isFull ? 'キャンセル待ち' : '予約する'}
                      {!isFull && <ChevronRight size={18} />}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        slot={selectedSlot}
        date={currentSchedule.date}
      />
    </div>
  );
};
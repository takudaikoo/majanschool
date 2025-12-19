import React, { useState } from 'react';
import { X, Phone, User, CheckCircle } from 'lucide-react';
import { TimeSlot, BookingForm, PlayerLevel } from '../types';
import { Button } from './Button';
import { formatDateJP, PLAYER_LEVELS } from '../constants';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  slot: TimeSlot | null;
  date: Date | null;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, slot, date }) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState<BookingForm>({
    name: '',
    phone: '',
    level: null,
  });

  if (!isOpen || !slot || !date) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.level) {
      alert("現在のレベルを選択してください");
      return;
    }
    // In a real app, this would send data to a backend
    console.log("Booking submitted:", { slot, date, formData });
    setStep('success');
  };

  const handleClose = () => {
    setStep('form');
    setFormData({ name: '', phone: '', level: null });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-xl overflow-hidden relative my-8">
        {/* Close Button */}
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 bg-stone-100 rounded-full hover:bg-stone-200 transition-colors z-10"
        >
          <X size={24} className="text-stone-500" />
        </button>

        <div className="p-8">
          {step === 'form' ? (
            <>
              <h3 className="text-2xl font-bold text-primary-700 mb-2">予約内容の確認</h3>
              <p className="text-stone-500 mb-6">以下の日程で予約を受け付けます。</p>

              <div className="bg-primary-50 rounded-xl p-4 mb-6 border border-primary-100">
                <div className="text-lg font-bold text-stone-800">{formatDateJP(date)}</div>
                <div className="flex items-center gap-2 text-2xl font-bold text-primary-600 mt-1">
                  {slot.startTime} <span className="text-sm text-stone-400">〜</span> {slot.endTime}
                </div>
                {slot.hasInstructor && (
                  <div className="mt-2 inline-block bg-accent-100 text-accent-700 text-xs px-2 py-1 rounded-full font-bold">
                    先生が教えます
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-stone-700 font-bold mb-2 text-lg">
                    お名前 <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-3.5 text-stone-400" size={20} />
                    <input 
                      type="text" 
                      required
                      placeholder="山田 花子"
                      className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-stone-200 focus:border-primary-400 focus:ring-0 text-lg"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-stone-700 font-bold mb-2 text-lg">
                    お電話番号 <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-3.5 text-stone-400" size={20} />
                    <input 
                      type="tel" 
                      required
                      placeholder="090-1234-5678"
                      className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-stone-200 focus:border-primary-400 focus:ring-0 text-lg"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-stone-700 font-bold mb-3 text-lg">
                    現在のレベル <span className="text-red-500">*</span>
                    <span className="block text-sm font-normal text-stone-500 mt-1">
                      クラス分けの参考にさせていただきます
                    </span>
                  </label>
                  <div className="grid gap-3">
                    {PLAYER_LEVELS.map((lvl) => (
                      <label 
                        key={lvl.id}
                        className={`
                          relative flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all
                          ${formData.level === lvl.id 
                            ? `${lvl.color} border-current ring-1 ring-offset-2 ring-current` 
                            : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50'}
                        `}
                      >
                        <input 
                          type="radio" 
                          name="level" 
                          value={lvl.id}
                          className="sr-only"
                          checked={formData.level === lvl.id}
                          onChange={() => setFormData({...formData, level: lvl.id})}
                        />
                        <div className="text-3xl mr-4">{lvl.icon}</div>
                        <div>
                          <div className="font-bold text-lg mb-0.5">{lvl.label}</div>
                          <div className="text-xs md:text-sm opacity-80 font-medium">
                            {lvl.description}
                          </div>
                        </div>
                        {formData.level === lvl.id && (
                          <div className="absolute top-3 right-3 text-current">
                            <CheckCircle size={20} />
                          </div>
                        )}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <Button type="submit" fullWidth size="lg">予約を確定する</Button>
                </div>
              </form>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={48} className="text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-stone-800 mb-4">予約を受け付けました</h3>
              <p className="text-stone-600 mb-8 leading-relaxed">
                ご予約ありがとうございます。<br/>
                当日お会いできるのを楽しみにしています。<br/>
                もしキャンセルされる場合は、お電話にてご連絡ください。
              </p>
              <Button onClick={handleClose} variant="secondary" fullWidth>
                閉じる
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
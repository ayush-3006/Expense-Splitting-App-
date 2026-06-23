import React, { useState } from 'react';
import { Settlement } from '../types';
import { ArrowRight, Copy, CheckCircle, Settings2, X, MessageCircle, SmartphoneNfc, Wallet, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  settlements: Settlement[];
}

export function BalancesList({ settlements }: Props) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [reminderFormat, setReminderFormat] = useState('Hey {from}, you owe {to} ₹{amount}! 💸');
  const [reminderMethod, setReminderMethod] = useState<'copy' | 'whatsapp' | 'gpay' | 'phonepe' | 'upi'>('copy');

  const handleRemind = (settlement: Settlement, index: number) => {
    const text = reminderFormat
      .replace('{from}', settlement.from.name)
      .replace('{to}', settlement.to.name)
      .replace('{amount}', settlement.amount.toFixed(2));

    const upiId = settlement.to.upiId;

    if (reminderMethod === 'copy') {
      navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } else if (reminderMethod === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
    } else if (['gpay', 'phonepe', 'upi'].includes(reminderMethod)) {
      if (!upiId) {
        alert(`${settlement.to.name} does not have a UPI ID saved.`);
        return;
      }
      
      const payeeName = encodeURIComponent(settlement.to.name);
      const amount = settlement.amount.toFixed(2);
      const upiUrl = `pa=${upiId}&pn=${payeeName}&am=${amount}&cu=INR`;
      
      if (reminderMethod === 'gpay') {
        window.location.href = `gpay://upi/pay?${upiUrl}`;
      } else if (reminderMethod === 'phonepe') {
        window.location.href = `phonepe://pay?${upiUrl}`;
      } else {
        window.location.href = `upi://pay?${upiUrl}`;
      }
    }
  };

  if (settlements.length === 0) return null;

  return (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="h-full bg-zinc-900 rounded-3xl text-white p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden">
      <div className="flex justify-between items-start z-10 relative">
        <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-widest leading-relaxed">
          {showSettings ? 'Notification Settings' : 'Settlement'}
        </h2>
        {showSettings ? (
           <button onClick={() => setShowSettings(false)} className="text-zinc-400 hover:text-white transition-colors">
              <X size={16} />
           </button>
        ) : (
          <span className="text-[10px] bg-zinc-800 px-2 py-1 rounded text-zinc-300 font-medium">{settlements.length} Pending</span>
        )}
      </div>
      
      {showSettings ? (
        <div className="flex-1 flex flex-col gap-4 relative z-10">
           <div>
             <label className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider mb-2 block">Message Template</label>
             <textarea 
               value={reminderFormat}
               onChange={(e) => setReminderFormat(e.target.value)}
               className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-sm outline-none focus:border-emerald-500 resize-none h-24 text-zinc-300"
             />
             <p className="text-[9px] text-zinc-500 mt-1">Variables: {'{from}'}, {'{to}'}, {'{amount}'}</p>
           </div>
           <div>
             <label className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider mb-2 block">Action Type</label>
             <div className="flex flex-wrap gap-2">
                <button 
                  onClick={() => setReminderMethod('copy')}
                  className={`px-3 py-2 text-xs font-bold rounded-lg border ${reminderMethod === 'copy' ? 'bg-zinc-700 border-zinc-600 text-white' : 'bg-transparent border-zinc-800 text-zinc-500'} transition-all flex-1`}
                >
                  Copy
                </button>
                <button 
                  onClick={() => setReminderMethod('whatsapp')}
                  className={`px-3 py-2 text-xs font-bold rounded-lg border ${reminderMethod === 'whatsapp' ? 'bg-emerald-600/20 border-emerald-500/30 text-emerald-400' : 'bg-transparent border-zinc-800 text-zinc-500'} transition-all flex-1`}
                >
                  WhatsApp
                </button>
             </div>
             <label className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider mb-2 mt-4 block">Payment Apps</label>
             <div className="flex flex-wrap gap-2">
                <button 
                  onClick={() => setReminderMethod('gpay')}
                  className={`px-3 py-2 text-xs font-bold rounded-lg border ${reminderMethod === 'gpay' ? 'bg-blue-600/20 border-blue-500/30 text-blue-400' : 'bg-transparent border-zinc-800 text-zinc-500'} transition-all flex-1`}
                >
                  GPay
                </button>
                <button 
                  onClick={() => setReminderMethod('phonepe')}
                  className={`px-3 py-2 text-xs font-bold rounded-lg border ${reminderMethod === 'phonepe' ? 'bg-indigo-600/20 border-indigo-500/30 text-indigo-400' : 'bg-transparent border-zinc-800 text-zinc-500'} transition-all flex-1`}
                >
                  PhonePe
                </button>
                <button 
                  onClick={() => setReminderMethod('upi')}
                  className={`px-3 py-2 text-xs font-bold rounded-lg border ${reminderMethod === 'upi' ? 'bg-zinc-700 border-zinc-600 text-white' : 'bg-transparent border-zinc-800 text-zinc-500'} transition-all flex-1`}
                >
                  Other UPI
                </button>
             </div>
           </div>
        </div>
      ) : (
        <div className="space-y-4 flex-1 flex flex-col justify-center max-h-[300px] overflow-y-auto pr-2 relative z-10">
          <AnimatePresence>
            {settlements.map((settlement, idx) => (
              <React.Fragment key={`${settlement.from.id}-${settlement.to.id}`}>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col gap-1"
                >
                  <div className="flex items-center gap-4 group">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                      <ArrowRight size={14} className="rotate-[-45deg]" />
                    </div>
                    <div className="flex-1 flex items-center justify-between">
                      <div>
                        <p className="text-xs opacity-60 uppercase tracking-tighter font-bold">{settlement.from.name} owes {settlement.to.name}</p>
                        <p className="text-lg font-bold tracking-tight text-emerald-400">₹{settlement.amount.toFixed(2)}</p>
                      </div>
                      <button 
                        onClick={() => handleRemind(settlement, idx)}
                        className="opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-white transition-all p-2 rounded-lg bg-zinc-800"
                        title={
                          reminderMethod === 'copy' ? 'Copy reminder' : 
                          reminderMethod === 'whatsapp' ? 'Send WhatsApp' : 
                          `Pay via ${reminderMethod}`
                        }
                      >
                        {reminderMethod === 'copy' ? (
                          copiedIndex === idx ? <CheckCircle size={14} className="text-emerald-400" /> : <Copy size={14} />
                        ) : reminderMethod === 'whatsapp' ? (
                          <MessageCircle size={14} />
                        ) : reminderMethod === 'gpay' ? (
                          <SmartphoneNfc size={14} className="text-blue-400" />
                        ) : reminderMethod === 'phonepe' ? (
                          <Wallet size={14} className="text-indigo-400" />
                        ) : (
                          <CreditCard size={14} className="text-emerald-400" />
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
                {idx < settlements.length - 1 && (
                  <div className="h-px bg-zinc-800 w-full"></div>
                )}
              </React.Fragment>
            ))}
          </AnimatePresence>
        </div>
      )}

      <button 
        onClick={() => setShowSettings(!showSettings)}
        className="w-full flex items-center justify-center gap-2 py-3 bg-zinc-800 hover:bg-zinc-700 transition-colors rounded-xl text-[10px] font-bold uppercase tracking-widest mt-2 text-zinc-300 hover:text-white relative z-10"
      >
        <Settings2 size={12} />
        {showSettings ? 'Save Settings' : 'Notification Settings'}
      </button>
    </motion.div>
  );
}

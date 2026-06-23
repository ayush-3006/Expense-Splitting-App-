import React from 'react';
import { Expense, Friend } from '../types';
import { Trash2, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  expenses: Expense[];
  friends: Friend[];
  onDelete: (id: string) => void;
}

export function ExpenseList({ expenses, friends, onDelete }: Props) {
  if (expenses.length === 0) return null;

  const getFriendName = (id: string) => friends.find(f => f.id === id)?.name || 'Unknown';

  return (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="h-full bg-white rounded-3xl border border-zinc-200 shadow-sm p-6 sm:p-8 overflow-y-auto">
      <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-6">Recent History</h2>
      <div className="space-y-4">
        <AnimatePresence>
          {expenses.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((expense, idx) => {
            const char = expense.description.charAt(0).toUpperCase();
            return (
              <motion.div 
                key={expense.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="group relative"
              >
                <div className="flex items-center justify-between border-b border-zinc-50 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-zinc-100 text-zinc-600 rounded-xl flex items-center justify-center font-bold">
                      {char}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-zinc-800">{expense.description}</p>
                      <p className="text-[10px] text-zinc-400 uppercase tracking-tight mt-0.5">
                        Paid by {getFriendName(expense.paidById)} via {expense.paymentMethod || 'Cash'} · Split {expense.splitAmongIds.length} ways
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="text-sm font-bold text-zinc-800">₹{expense.amount.toFixed(2)}</p>
                    <button 
                      onClick={() => onDelete(expense.id)}
                      className="opacity-0 group-hover:opacity-100 p-2 bg-rose-50 text-rose-500 hover:bg-rose-100 rounded-lg transition-all"
                      title="Delete expense"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

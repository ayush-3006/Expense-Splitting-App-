import React, { useState, useEffect } from 'react';
import { Friend, Expense, Group } from '../types';
import { Receipt } from 'lucide-react';
import { motion } from 'motion/react';

interface Props {
  friends: Friend[];
  groups: Group[];
  onAddExpense: (expense: Omit<Expense, 'id' | 'date'>) => void;
}

export function ExpenseForm({ friends, groups, onAddExpense }: Props) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [paidById, setPaidById] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [splitAmongIds, setSplitAmongIds] = useState<string[]>([]);

  useEffect(() => {
    if (friends.length > 0 && !paidById) {
      setPaidById(friends[0].id);
    }
  }, [friends, paidById]);

  // Initially select all friends if none are selected
  useEffect(() => {
    if (friends.length > 0 && splitAmongIds.length === 0) {
       setSplitAmongIds(friends.map(f => f.id));
    }
  }, [friends]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || !amount || parseFloat(amount) <= 0 || !paidById || splitAmongIds.length === 0) return;

    onAddExpense({
      description: description.trim(),
      amount: parseFloat(amount),
      paidById,
      splitAmongIds,
      paymentMethod: paymentMethod || 'Cash'
    });

    setDescription('');
    setAmount('');
  };

  const toggleSplit = (id: string) => {
    if (splitAmongIds.includes(id)) {
      setSplitAmongIds(splitAmongIds.filter(x => x !== id));
    } else {
      setSplitAmongIds([...splitAmongIds, id]);
    }
  };

  const selectGroup = (groupId: string) => {
    if (!groupId) return;
    const group = groups.find(g => g.id === groupId);
    if (group) {
      // Also ensure paidById is selected
      const ids = new Set([...group.memberIds]);
      if (paidById) ids.add(paidById);
      setSplitAmongIds(Array.from(ids));
    }
  };

  if (friends.length < 2) return null;

  return (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="h-full bg-white rounded-3xl border border-zinc-200 shadow-sm p-6 sm:p-8 flex flex-col justify-between gap-6">
      <form onSubmit={handleSubmit} className="flex flex-col h-full justify-between gap-6">
        <div>
          <h2 className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-1">New Expense</h2>
          <div className="flex items-end gap-2 mb-6 text-4xl font-light text-zinc-400">
            <span>₹</span>
            <input
              type="number"
              required
              min="0.01"
              step="0.01"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-transparent text-zinc-900 font-medium outline-none placeholder:text-zinc-300"
            />
          </div>
          
          <input
            type="text"
            required
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="What was this for? (e.g. Dinner)"
            className="w-full text-xl border-b border-zinc-100 pb-4 outline-none focus:border-indigo-500 transition-colors placeholder:text-zinc-300 text-zinc-900"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Paid By</label>
              <select
                value={paidById}
                onChange={e => setPaidById(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-zinc-800 transition-all font-medium"
              >
                <option value="" disabled>Select person</option>
                {friends.map(f => (
                  <option key={f.id} value={f.id}>{f.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Payment Method</label>
              <select
                value={paymentMethod}
                onChange={e => setPaymentMethod(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-zinc-800 transition-all font-medium"
              >
                <option value="">Cash</option>
                <option value="UPI">UPI / GPay</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Credit Card">Credit Card</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-end">
            <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Split with</p>
            {groups.length > 0 && (
              <select 
                onChange={(e) => selectGroup(e.target.value)}
                className="bg-zinc-100 border border-zinc-200 rounded-lg px-2 py-1 text-xs font-bold text-zinc-600 outline-none"
                defaultValue=""
              >
                <option value="" disabled>Quick select group</option>
                {groups.map(g => (
                  <option key={g.id} value={g.id}>{g.name}</option>
                ))}
              </select>
            )}
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1">
            {friends.map(friend => {
              const isSelected = splitAmongIds.includes(friend.id);
              const isPaidBy = paidById === friend.id;
              const perPerson = amount && splitAmongIds.length > 0 ? (parseFloat(amount) / splitAmongIds.length).toFixed(2) : '-';
              
              let btnClass = "w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center transition-all ";
              if (isSelected && isPaidBy) {
                 btnClass += "bg-indigo-600 text-white ring-4 ring-indigo-100";
              } else if (isSelected) {
                 btnClass += "bg-zinc-100 border-2 border-indigo-500 text-zinc-800";
              } else {
                 btnClass += "bg-zinc-100 border-2 border-transparent text-zinc-800 opacity-40 hover:opacity-100";
              }

              return (
                <div key={friend.id} className="flex flex-col items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleSplit(friend.id)}
                    className={btnClass}
                  >
                    <span className="text-xs font-bold">{friend.name.substring(0, 2).toUpperCase()}</span>
                  </button>
                  <span className={`text-[10px] font-medium ${isSelected ? 'text-zinc-900' : 'text-zinc-400'}`}>
                    {isSelected ? `₹${Math.min(999999, Number(perPerson))}` : '-'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-zinc-900 hover:bg-zinc-800 transition-colors text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-sm shadow-xl shadow-zinc-200 mt-2"
        >
          Forward Split Requests
        </button>
      </form>
    </motion.div>
  );
}


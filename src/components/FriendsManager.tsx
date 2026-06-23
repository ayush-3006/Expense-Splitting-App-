import React, { useState } from 'react';
import { Friend } from '../types';
import { Plus, X, Users } from 'lucide-react';
import { motion } from 'motion/react';

interface Props {
  friends: Friend[];
  onAddFriend: (name: string, upiId?: string) => void;
  onRemoveFriend: (id: string) => void;
}

export function FriendsManager({ friends, onAddFriend, onRemoveFriend }: Props) {
  const [name, setName] = useState('');
  const [upiId, setUpiId] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAddFriend(name.trim(), upiId.trim());
      setName('');
      setUpiId('');
    }
  };

  return (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="h-full bg-indigo-600 rounded-3xl text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
      <div>
        <h2 className="text-xs font-bold opacity-70 uppercase tracking-widest mb-6">Group Members</h2>
        
        <form onSubmit={handleAdd} className="flex flex-col gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name (e.g. Rahul)"
            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm outline-none focus:border-white focus:bg-white/20 text-white placeholder:text-white/50 transition-all font-medium"
          />
          <input
            type="text"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
            placeholder="UPI ID (Optional)"
            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm outline-none focus:border-white focus:bg-white/20 text-white placeholder:text-white/50 transition-all font-medium"
          />
          <button
            type="submit"
            disabled={!name.trim()}
            className="w-full py-3 bg-white text-indigo-900 hover:bg-zinc-100 disabled:opacity-50 rounded-xl text-sm font-bold uppercase tracking-widest transition-all mt-1"
          >
            Add Member
          </button>
        </form>
      </div>

      <div className="space-y-4">
        <div className="bg-white/10 p-3 rounded-2xl border border-white/10 min-h-[4rem]">
          <p className="text-[10px] uppercase tracking-wider opacity-60 mb-3 px-1">Active Roster</p>
          {friends.length > 0 ? (
            <div className="flex flex-col gap-2 max-h-[160px] overflow-y-auto pr-1">
              {friends.map(friend => (
                <div key={friend.id} className="flex items-center justify-between bg-indigo-500/20 hover:bg-indigo-500/40 transition-colors p-2 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-400 text-indigo-900 flex items-center justify-center text-xs font-bold shadow-sm">
                      {friend.name.substring(0, 2).toUpperCase()}
                    </div>
                    <span className="text-sm font-medium">{friend.name}</span>
                  </div>
                  <button 
                    onClick={() => onRemoveFriend(friend.id)} 
                    className="w-8 h-8 flex items-center justify-center rounded-full text-indigo-200 hover:bg-rose-500/20 hover:text-rose-300 transition-all"
                    title="Remove member"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm opacity-50 font-medium px-1">No members yet. Add yourself first!</p>
          )}
        </div>
        <div className="flex justify-between items-center px-2">
          <span className="text-xs opacity-70 font-medium">{friends.length} Active {friends.length === 1 ? 'member' : 'members'}</span>
          {friends.length > 0 && (
            <div className="flex -space-x-2">
              {friends.slice(0, 3).map((f) => (
                <div key={`avatar-${f.id}`} className="w-6 h-6 rounded-full bg-indigo-400 border border-indigo-600 flex items-center justify-center text-[8px] font-bold">
                  {f.name.substring(0, 2).toUpperCase()}
                </div>
              ))}
              {friends.length > 3 && (
                <div className="w-6 h-6 rounded-full bg-indigo-300 border border-indigo-600 flex items-center justify-center text-[8px] font-bold text-indigo-900">
                  +{friends.length - 3}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

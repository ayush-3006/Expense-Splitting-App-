import React, { useState } from 'react';
import { Friend, Group } from '../types';
import { Users, X } from 'lucide-react';
import { motion } from 'motion/react';

interface Props {
  friends: Friend[];
  groups: Group[];
  onAddGroup: (name: string, memberIds: string[]) => void;
  onRemoveGroup: (id: string) => void;
}

export function GroupsManager({ friends, groups, onAddGroup, onRemoveGroup }: Props) {
  const [name, setName] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isCreating, setIsCreating] = useState(false);

  const handleCreateClick = () => {
    setIsCreating(true);
    // Auto-select all friends by default to make it easier
    setSelectedIds(friends.map(f => f.id));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && selectedIds.length > 0) {
      onAddGroup(name.trim(), selectedIds);
      setName('');
      setSelectedIds([]);
      setIsCreating(false);
    }
  };

  const toggleMember = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(x => x !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="h-full bg-indigo-100 rounded-3xl text-indigo-900 border border-indigo-200 p-6 sm:p-8 flex flex-col justify-between gap-4">
      <div className="flex flex-col h-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xs font-bold text-indigo-800 uppercase tracking-widest">Friend Groups</h2>
          {!isCreating && (
            <button
              onClick={handleCreateClick}
              className="text-xs font-bold uppercase bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700 transition"
            >
              + New
            </button>
          )}
        </div>

        {isCreating && (
          <form onSubmit={handleAdd} className="bg-white/50 p-4 rounded-xl border border-indigo-200 mb-4 flex-shrink-0">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Group name (e.g. Roommates)"
              className="w-full bg-white border border-indigo-100 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-400 mb-3"
            />
            <p className="text-[10px] font-bold text-indigo-800 uppercase tracking-wider mb-2">Select Members:</p>
            <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 mb-3">
              {friends.map(f => {
                const selected = selectedIds.includes(f.id);
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => toggleMember(f.id)}
                    className={`shrink-0 px-2 py-1 rounded-md text-[10px] font-bold uppercase transition ${selected ? 'bg-indigo-600 text-white' : 'bg-white text-indigo-400 border border-indigo-200'}`}
                  >
                    {f.name}
                  </button>
                );
              })}
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={!name.trim() || selectedIds.length === 0}
                className="flex-1 bg-indigo-600 text-white py-2 rounded-lg text-xs font-bold disabled:opacity-50"
              >
                Save Group
              </button>
              <button
                type="button"
                onClick={() => setIsCreating(false)}
                className="px-3 bg-indigo-200 text-indigo-800 rounded-lg text-xs font-bold"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="space-y-2 flex-1 overflow-y-auto pr-1">
          {groups.length === 0 && !isCreating && (
            <p className="text-xs text-indigo-500 font-medium italic">No groups yet. Create one to easily split expenses.</p>
          )}
          {groups.map(group => (
            <div key={group.id} className="bg-white p-3 rounded-xl border border-indigo-100 flex justify-between items-center group/item hover:border-indigo-300 transition-all">
              <div>
                <p className="font-bold text-sm tracking-tight">{group.name}</p>
                <p className="text-[10px] text-indigo-400 uppercase tracking-tight mt-0.5">
                  {group.memberIds.length} members
                </p>
              </div>
              <button
                onClick={() => onRemoveGroup(group.id)}
                className="text-indigo-300 hover:text-red-500 opacity-0 group-hover/item:opacity-100 transition-all p-1"
                title="Delete group"
              >
                 <X size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

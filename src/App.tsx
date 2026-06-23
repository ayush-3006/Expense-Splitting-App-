import React, { useState, useEffect } from 'react';
import { HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';
import { Friend, Expense, Group } from './types';
import { calculateBalances } from './lib/calculate';
import { FriendsManager } from './components/FriendsManager';
import { ExpenseForm } from './components/ExpenseForm';
import { BalancesList } from './components/BalancesList';
import { ExpenseList } from './components/ExpenseList';
import { GroupsManager } from './components/GroupsManager';

function generateId() {
  return Math.random().toString(36).substring(2, 9);
}

export default function App() {
  const [friends, setFriends] = useState<Friend[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedFriends = localStorage.getItem('expenses_app_friends');
    const savedExpenses = localStorage.getItem('expenses_app_data');
    const savedGroups = localStorage.getItem('expenses_app_groups');
    if (savedFriends) setFriends(JSON.parse(savedFriends));
    if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
    if (savedGroups) setGroups(JSON.parse(savedGroups));
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('expenses_app_friends', JSON.stringify(friends));
      localStorage.setItem('expenses_app_data', JSON.stringify(expenses));
      localStorage.setItem('expenses_app_groups', JSON.stringify(groups));
    }
  }, [friends, expenses, groups, isLoaded]);

  const handleAddFriend = (name: string, upiId?: string) => {
    setFriends([...friends, { id: generateId(), name, upiId }]);
  };

  const handleRemoveFriend = (id: string) => {
    setFriends(friends.filter(f => f.id !== id));
    setGroups(groups.map(g => ({ ...g, memberIds: g.memberIds.filter(mid => mid !== id) })));
  };

  const handleAddGroup = (name: string, memberIds: string[]) => {
    setGroups([...groups, { id: generateId(), name, memberIds }]);
  };

  const handleRemoveGroup = (id: string) => {
    setGroups(groups.filter(g => g.id !== id));
  };

  const handleAddExpense = (expenseData: Omit<Expense, 'id' | 'date'>) => {
    const newExpense: Expense = {
      ...expenseData,
      id: generateId(),
      date: new Date().toISOString()
    };
    setExpenses([...expenses, newExpense]);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  if (!isLoaded) return <div className="min-h-screen bg-slate-950" />;

  const settlements = calculateBalances(friends, expenses);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans flex flex-col overflow-x-hidden">
      <header className="p-4 sm:p-6 border-b border-zinc-200 flex justify-between items-center bg-white flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-md">S</div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-zinc-800 uppercase">TTMM-Split!</h1>
        </div>
      </header>

      <main className="flex-1 p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:auto-rows-max lg:grid-rows-6 max-w-[1200px] mx-auto w-full">
        {friends.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="col-span-1 lg:col-span-12 text-center text-zinc-500 font-medium py-12">
            No friends added yet. Start by adding yourself and others!
          </motion.div>
        )}

        <div className="col-span-1 lg:col-span-8 lg:row-span-3">
          <ExpenseForm friends={friends} groups={groups} onAddExpense={handleAddExpense} />
        </div>

        <div className="col-span-1 lg:col-span-4 lg:row-span-3">
          <FriendsManager friends={friends} onAddFriend={handleAddFriend} onRemoveFriend={handleRemoveFriend} />
        </div>

        <div className="col-span-1 lg:col-span-4 lg:row-span-3">
          <GroupsManager friends={friends} groups={groups} onAddGroup={handleAddGroup} onRemoveGroup={handleRemoveGroup} />
        </div>

        <div className="col-span-1 lg:col-span-4 lg:row-span-3">
          <ExpenseList expenses={expenses} friends={friends} onDelete={handleDeleteExpense} />
        </div>

        <div className="col-span-1 lg:col-span-4 lg:row-span-3">
          <BalancesList settlements={settlements} />
        </div>
      </main>
    </div>
  );
}

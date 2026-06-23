import { Friend, Expense, Settlement } from '../types';

export function calculateBalances(friends: Friend[], expenses: Expense[]): Settlement[] {
  const balances: Record<string, number> = {};
  friends.forEach(f => {
    balances[f.id] = 0;
  });

  expenses.forEach(exp => {
    if (balances[exp.paidById] !== undefined) {
      balances[exp.paidById] += exp.amount;
    }

    const validSplitIds = exp.splitAmongIds.filter(id =>
      friends.find(f => f.id === id)
    );
    if (validSplitIds.length > 0) {
      const share = exp.amount / validSplitIds.length;
      validSplitIds.forEach(id => {
        if (balances[id] !== undefined) {
          balances[id] -= share;
        }
      });
    }
  });

  const debtors = friends
    .map(f => ({ friend: f, balance: balances[f.id] }))
    .filter(x => x.balance < -0.005)
    .sort((a, b) => a.balance - b.balance);

  const creditors = friends
    .map(f => ({ friend: f, balance: balances[f.id] }))
    .filter(x => x.balance > 0.005)
    .sort((a, b) => b.balance - a.balance);

  const settlements: Settlement[] = [];
  let dIndex = 0;
  let cIndex = 0;

  while (dIndex < debtors.length && cIndex < creditors.length) {
    const debtor = debtors[dIndex];
    const creditor = creditors[cIndex];

    const amount = Math.min(-debtor.balance, creditor.balance);

    settlements.push({
      from: debtor.friend,
      to: creditor.friend,
      amount: amount
    });

    debtor.balance += amount;
    creditor.balance -= amount;

    if (Math.abs(debtor.balance) < 0.01) dIndex++;
    if (Math.abs(creditor.balance) < 0.01) cIndex++;
  }

  return settlements;
}

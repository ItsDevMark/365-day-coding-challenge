export const formatPHP = (value = 0) =>
  `₱${Number(value).toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const calculateTotal = (items = []) =>
  items.reduce((sum, item) => sum + (item.isIncome ? item.amount : -item.amount), 0);

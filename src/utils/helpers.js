export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
};

export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateTime = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const getStatusColor = (status) => {
  const colors = {
    active: 'bg-green-100 text-green-700',
    inactive: 'bg-red-100 text-red-700',
    paid: 'bg-green-100 text-green-700',
    unpaid: 'bg-red-100 text-red-700',
    partial: 'bg-yellow-100 text-yellow-700',
    in_stock: 'bg-green-100 text-green-700',
    low_stock: 'bg-yellow-100 text-yellow-700',
    out_of_stock: 'bg-red-100 text-red-700',
    expired: 'bg-red-100 text-red-700',
    expiring_soon: 'bg-orange-100 text-orange-700',
    valid: 'bg-green-100 text-green-700',
  };
  return colors[status] || 'bg-gray-100 text-gray-700';
};

export const generateInvoiceNo = (prefix = 'INV') => {
  const timestamp = Date.now().toString().slice(-8);
  return `${prefix}-${timestamp}`;
};

export const calcSubtotal = (qty, price) => {
  return (parseFloat(qty) || 0) * (parseFloat(price) || 0);
};

export const calcGrandTotal = (items, discount = 0) => {
  const total = items.reduce((sum, item) => sum + calcSubtotal(item.quantity, item.unit_price || item.purchase_price), 0);
  return total - (parseFloat(discount) || 0);
};

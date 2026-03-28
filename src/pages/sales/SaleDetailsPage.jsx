import { useParams } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import { formatCurrency, formatDate } from '../../utils/helpers';

const dummySale = {
  id: 1, sale_invoice_no: 'SL-00012345', customer: 'John Doe', sale_date: '2026-03-28',
  total_amount: 145.50, discount: 5.00, payment_method: 'Cash', payment_status: 'paid',
  notes: 'Customer requested receipt copy',
  items: [
    { id: 1, medicine: 'Paracetamol 500mg', batch_no: 'BT-20260301', quantity: 10, unit_price: 5.00, subtotal: 50.00 },
    { id: 2, medicine: 'Omeprazole 20mg', batch_no: 'BT-20260110', quantity: 5, unit_price: 9.00, subtotal: 45.00 },
    { id: 3, medicine: 'Amlodipine 5mg', batch_no: 'BT-20260305', quantity: 4, unit_price: 14.00, subtotal: 56.00 },
  ],
};

export default function SaleDetailsPage() {
  const { id } = useParams();
  const s = dummySale;
  const subtotal = s.items.reduce((sum, i) => sum + i.subtotal, 0);

  return (
    <div>
      <PageHeader
        title="Sale Details"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Sales', path: '/sales' }, { label: 'Sale Details' }]}
      />
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-4xl">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800">{s.sale_invoice_no}</h2>
            <p className="text-sm text-gray-500 mt-1">{formatDate(s.sale_date)}</p>
          </div>
          <StatusBadge status={s.payment_status} />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 bg-gray-50 rounded-lg p-4">
          <div><p className="text-xs text-gray-500">Customer</p><p className="font-medium text-gray-800 text-sm">{s.customer}</p></div>
          <div><p className="text-xs text-gray-500">Payment Method</p><p className="font-medium text-gray-800 text-sm">{s.payment_method}</p></div>
          <div><p className="text-xs text-gray-500">Discount</p><p className="font-medium text-gray-800 text-sm">{formatCurrency(s.discount)}</p></div>
          <div><p className="text-xs text-gray-500">Total</p><p className="font-bold text-gray-800">{formatCurrency(s.total_amount)}</p></div>
        </div>
        {s.notes && <p className="text-sm text-gray-600 bg-yellow-50 rounded-lg p-3 mb-6"><span className="font-medium">Notes:</span> {s.notes}</p>}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-200 text-gray-500 text-xs uppercase">
              <th className="py-2 text-left">#</th>
              <th className="py-2 text-left">Medicine</th>
              <th className="py-2 text-left">Batch</th>
              <th className="py-2 text-right">Qty</th>
              <th className="py-2 text-right">Unit Price</th>
              <th className="py-2 text-right">Subtotal</th>
            </tr></thead>
            <tbody>
              {s.items.map((item, idx) => (
                <tr key={item.id} className="border-b border-gray-100">
                  <td className="py-2 text-gray-500">{idx + 1}</td>
                  <td className="py-2 font-medium text-gray-800">{item.medicine}</td>
                  <td className="py-2 text-gray-600">{item.batch_no}</td>
                  <td className="py-2 text-right">{item.quantity}</td>
                  <td className="py-2 text-right">{formatCurrency(item.unit_price)}</td>
                  <td className="py-2 text-right font-medium">{formatCurrency(item.subtotal)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-gray-200"><td colSpan={5} className="py-2 text-right text-gray-500">Subtotal</td><td className="py-2 text-right font-medium">{formatCurrency(subtotal)}</td></tr>
              <tr><td colSpan={5} className="py-1 text-right text-gray-500">Discount</td><td className="py-1 text-right text-red-500">-{formatCurrency(s.discount)}</td></tr>
              <tr className="border-t-2 border-gray-200"><td colSpan={5} className="py-3 text-right font-semibold text-gray-700">Grand Total</td><td className="py-3 text-right text-lg font-bold text-gray-800">{formatCurrency(s.total_amount)}</td></tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}

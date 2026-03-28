import { useParams } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import { formatCurrency, formatDate } from '../../utils/helpers';

const dummyPurchase = {
  id: 1, purchase_invoice_no: 'PO-00005678', supplier: 'MedSupply Co.', purchase_date: '2026-03-28',
  total_amount: 2500.00, payment_status: 'paid', notes: 'Urgent restocking order',
  items: [
    { id: 1, medicine: 'Paracetamol 500mg', batch_no: 'BT-20260328A', quantity: 200, purchase_price: 2.50, expiry_date: '2027-06-15', subtotal: 500.00 },
    { id: 2, medicine: 'Amoxicillin 250mg', batch_no: 'BT-20260328B', quantity: 100, purchase_price: 3.00, expiry_date: '2027-03-10', subtotal: 300.00 },
    { id: 3, medicine: 'Omeprazole 20mg', batch_no: 'BT-20260328C', quantity: 150, purchase_price: 4.00, expiry_date: '2027-12-20', subtotal: 600.00 },
    { id: 4, medicine: 'Amlodipine 5mg', batch_no: 'BT-20260328D', quantity: 100, purchase_price: 6.00, expiry_date: '2027-09-30', subtotal: 600.00 },
    { id: 5, medicine: 'Vitamin D3 1000IU', batch_no: 'BT-20260328E', quantity: 100, purchase_price: 5.00, expiry_date: '2028-01-25', subtotal: 500.00 },
  ],
};

export default function PurchaseDetailsPage() {
  const { id } = useParams();
  const p = dummyPurchase;

  return (
    <div>
      <PageHeader
        title="Purchase Details"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Purchases', path: '/purchases' }, { label: 'Purchase Details' }]}
      />
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-4xl mb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div><p className="text-xs text-gray-500">Invoice No</p><p className="font-semibold text-gray-800">{p.purchase_invoice_no}</p></div>
          <div><p className="text-xs text-gray-500">Supplier</p><p className="font-semibold text-gray-800">{p.supplier}</p></div>
          <div><p className="text-xs text-gray-500">Date</p><p className="font-semibold text-gray-800">{formatDate(p.purchase_date)}</p></div>
          <div><p className="text-xs text-gray-500">Payment Status</p><StatusBadge status={p.payment_status} /></div>
        </div>
        {p.notes && <p className="text-sm text-gray-600 bg-gray-50 rounded-lg p-3 mb-6"><span className="font-medium text-gray-700">Notes:</span> {p.notes}</p>}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-200 text-gray-500 text-xs uppercase">
              <th className="py-2 text-left">#</th>
              <th className="py-2 text-left">Medicine</th>
              <th className="py-2 text-left">Batch No</th>
              <th className="py-2 text-right">Qty</th>
              <th className="py-2 text-right">Unit Price</th>
              <th className="py-2 text-left">Expiry</th>
              <th className="py-2 text-right">Subtotal</th>
            </tr></thead>
            <tbody>
              {p.items.map((item, idx) => (
                <tr key={item.id} className="border-b border-gray-100">
                  <td className="py-2 text-gray-500">{idx + 1}</td>
                  <td className="py-2 font-medium text-gray-800">{item.medicine}</td>
                  <td className="py-2 text-gray-600">{item.batch_no}</td>
                  <td className="py-2 text-right">{item.quantity}</td>
                  <td className="py-2 text-right">{formatCurrency(item.purchase_price)}</td>
                  <td className="py-2">{formatDate(item.expiry_date)}</td>
                  <td className="py-2 text-right font-medium">{formatCurrency(item.subtotal)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-gray-200">
                <td colSpan={6} className="py-3 text-right font-semibold text-gray-700">Grand Total</td>
                <td className="py-3 text-right text-lg font-bold text-gray-800">{formatCurrency(p.total_amount)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}

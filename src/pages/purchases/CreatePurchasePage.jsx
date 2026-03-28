import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import InputField from '../../components/forms/InputField';
import SelectField from '../../components/forms/SelectField';
import TextareaField from '../../components/forms/TextareaField';
import Button from '../../components/common/Button';
import { PAYMENT_STATUS_OPTIONS } from '../../constants';
import { formatCurrency, generateInvoiceNo, calcSubtotal } from '../../utils/helpers';

const supplierOptions = [
  { value: '1', label: 'MedSupply Co.' },
  { value: '2', label: 'PharmaDist Inc.' },
  { value: '3', label: 'HealthCare Ltd.' },
  { value: '4', label: 'Global Pharma' },
];

const medicineOptions = [
  { value: '1', label: 'Paracetamol 500mg' },
  { value: '2', label: 'Amoxicillin 250mg' },
  { value: '3', label: 'Omeprazole 20mg' },
  { value: '4', label: 'Vitamin D3 1000IU' },
  { value: '5', label: 'Amlodipine 5mg' },
];

const emptyItem = { medicine_id: '', batch_no: '', quantity: '', purchase_price: '', expiry_date: '' };

export default function CreatePurchasePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    supplier_id: '', purchase_date: new Date().toISOString().slice(0, 10),
    invoice_no: generateInvoiceNo('PO'), notes: '', payment_status: 'unpaid',
  });
  const [items, setItems] = useState([{ ...emptyItem }]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleItemChange = (index, e) => {
    const { name, value } = e.target;
    setItems((prev) => prev.map((item, i) => i === index ? { ...item, [name]: value } : item));
  };

  const addItem = () => setItems((prev) => [...prev, { ...emptyItem }]);
  const removeItem = (index) => setItems((prev) => prev.filter((_, i) => i !== index));

  const grandTotal = items.reduce((sum, item) => sum + calcSubtotal(item.quantity, item.purchase_price), 0);

  const validate = () => {
    const errs = {};
    if (!form.supplier_id) errs.supplier_id = 'Supplier is required';
    if (!form.purchase_date) errs.purchase_date = 'Date is required';
    if (items.length === 0 || items.every((i) => !i.medicine_id)) errs.items = 'Add at least one item';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setLoading(true);
    try {
      // await purchaseService.createPurchase({ ...form, items, total_amount: grandTotal });
      console.log('Create purchase:', { ...form, items, total_amount: grandTotal });
      navigate('/purchases');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Create Purchase"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Purchases', path: '/purchases' }, { label: 'Create Purchase' }]}
      />
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">Purchase Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SelectField label="Supplier" name="supplier_id" options={supplierOptions} value={form.supplier_id} onChange={handleFormChange} error={errors.supplier_id} required />
            <InputField label="Purchase Date" name="purchase_date" type="date" value={form.purchase_date} onChange={handleFormChange} error={errors.purchase_date} required />
            <InputField label="Invoice No" name="invoice_no" value={form.invoice_no} onChange={handleFormChange} />
            <SelectField label="Payment Status" name="payment_status" options={PAYMENT_STATUS_OPTIONS} value={form.payment_status} onChange={handleFormChange} />
          </div>
          <div className="mt-4">
            <TextareaField label="Notes" name="notes" value={form.notes} onChange={handleFormChange} rows={2} />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Purchase Items</h3>
            <Button type="button" size="sm" onClick={addItem}>+ Add Item</Button>
          </div>
          {errors.items && <p className="text-xs text-red-500 mb-3">{errors.items}</p>}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 text-xs uppercase">
                  <th className="py-2 text-left w-56">Medicine</th>
                  <th className="py-2 text-left w-32">Batch No</th>
                  <th className="py-2 text-left w-24">Qty</th>
                  <th className="py-2 text-left w-28">Unit Price</th>
                  <th className="py-2 text-left w-36">Expiry Date</th>
                  <th className="py-2 text-right w-28">Subtotal</th>
                  <th className="py-2 w-16"></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, idx) => (
                  <tr key={idx} className="border-b border-gray-100">
                    <td className="py-2 pr-2">
                      <SelectField name="medicine_id" options={medicineOptions} value={item.medicine_id} onChange={(e) => handleItemChange(idx, e)} placeholder="Select medicine" />
                    </td>
                    <td className="py-2 pr-2">
                      <InputField name="batch_no" value={item.batch_no} onChange={(e) => handleItemChange(idx, e)} placeholder="Batch" />
                    </td>
                    <td className="py-2 pr-2">
                      <InputField name="quantity" type="number" value={item.quantity} onChange={(e) => handleItemChange(idx, e)} placeholder="0" />
                    </td>
                    <td className="py-2 pr-2">
                      <InputField name="purchase_price" type="number" value={item.purchase_price} onChange={(e) => handleItemChange(idx, e)} placeholder="0.00" />
                    </td>
                    <td className="py-2 pr-2">
                      <InputField name="expiry_date" type="date" value={item.expiry_date} onChange={(e) => handleItemChange(idx, e)} />
                    </td>
                    <td className="py-2 text-right font-medium text-gray-800">{formatCurrency(calcSubtotal(item.quantity, item.purchase_price))}</td>
                    <td className="py-2 text-center">
                      {items.length > 1 && (
                        <button type="button" onClick={() => removeItem(idx)} className="text-red-400 hover:text-red-600 text-lg">×</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-end mt-4">
            <div className="bg-gray-50 rounded-lg px-6 py-3 text-right">
              <span className="text-sm text-gray-500 mr-4">Grand Total:</span>
              <span className="text-xl font-bold text-gray-800">{formatCurrency(grandTotal)}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button type="submit" loading={loading}>Save Purchase</Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/purchases')}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}

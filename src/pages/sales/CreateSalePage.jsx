import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import InputField from '../../components/forms/InputField';
import SelectField from '../../components/forms/SelectField';
import TextareaField from '../../components/forms/TextareaField';
import Button from '../../components/common/Button';
import { PAYMENT_METHOD_OPTIONS } from '../../constants';
import { formatCurrency, generateInvoiceNo, calcSubtotal } from '../../utils/helpers';

const customerOptions = [
  { value: '', label: 'Walk-in Customer' },
  { value: '1', label: 'John Doe' },
  { value: '2', label: 'Jane Smith' },
  { value: '3', label: 'Robert Brown' },
  { value: '4', label: 'Emily Wilson' },
  { value: '5', label: 'Michael Lee' },
];

const medicineOptions = [
  { value: '1', label: 'Paracetamol 500mg', price: 5.00, stock: 500 },
  { value: '2', label: 'Amoxicillin 250mg', price: 7.50, stock: 8 },
  { value: '3', label: 'Omeprazole 20mg', price: 9.00, stock: 200 },
  { value: '4', label: 'Vitamin D3 1000IU', price: 12.00, stock: 0 },
  { value: '5', label: 'Amlodipine 5mg', price: 14.00, stock: 150 },
];

const emptyItem = { medicine_id: '', quantity: '', unit_price: '', batch_no: '' };

export default function CreateSalePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    customer_id: '', sale_date: new Date().toISOString().slice(0, 10),
    invoice_no: generateInvoiceNo('SL'), payment_method: 'cash', discount: '0', notes: '',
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
    setItems((prev) => prev.map((item, i) => {
      if (i !== index) return item;
      const updated = { ...item, [name]: value };
      if (name === 'medicine_id') {
        const med = medicineOptions.find((m) => m.value === value);
        if (med) updated.unit_price = med.price.toString();
      }
      return updated;
    }));
  };

  const addItem = () => setItems((prev) => [...prev, { ...emptyItem }]);
  const removeItem = (index) => setItems((prev) => prev.filter((_, i) => i !== index));

  const subtotal = items.reduce((sum, item) => sum + calcSubtotal(item.quantity, item.unit_price), 0);
  const discount = parseFloat(form.discount) || 0;
  const grandTotal = subtotal - discount;

  const getStockWarning = (item) => {
    if (!item.medicine_id || !item.quantity) return null;
    const med = medicineOptions.find((m) => m.value === item.medicine_id);
    if (!med) return null;
    if (med.stock === 0) return 'Out of stock!';
    if (parseInt(item.quantity) > med.stock) return `Only ${med.stock} in stock`;
    return null;
  };

  const validate = () => {
    const errs = {};
    if (!form.sale_date) errs.sale_date = 'Date is required';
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
      // await saleService.createSale({ ...form, items, total_amount: grandTotal });
      console.log('Create sale:', { ...form, items, total_amount: grandTotal });
      navigate('/sales');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="New Sale"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Sales', path: '/sales' }, { label: 'New Sale' }]}
      />
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">Sale Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <SelectField label="Customer" name="customer_id" options={customerOptions} value={form.customer_id} onChange={handleFormChange} placeholder="Walk-in Customer" />
            <InputField label="Sale Date" name="sale_date" type="date" value={form.sale_date} onChange={handleFormChange} error={errors.sale_date} required />
            <InputField label="Invoice No" name="invoice_no" value={form.invoice_no} onChange={handleFormChange} disabled />
            <SelectField label="Payment Method" name="payment_method" options={PAYMENT_METHOD_OPTIONS} value={form.payment_method} onChange={handleFormChange} />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Sale Items</h3>
            <Button type="button" size="sm" onClick={addItem}>+ Add Item</Button>
          </div>
          {errors.items && <p className="text-xs text-red-500 mb-3">{errors.items}</p>}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 text-xs uppercase">
                  <th className="py-2 text-left w-56">Medicine</th>
                  <th className="py-2 text-left w-28">Batch</th>
                  <th className="py-2 text-left w-24">Qty</th>
                  <th className="py-2 text-left w-28">Unit Price</th>
                  <th className="py-2 text-right w-28">Subtotal</th>
                  <th className="py-2 w-20"></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, idx) => {
                  const warning = getStockWarning(item);
                  return (
                    <tr key={idx} className="border-b border-gray-100">
                      <td className="py-2 pr-2">
                        <SelectField name="medicine_id" options={medicineOptions.map((m) => ({ value: m.value, label: m.label }))} value={item.medicine_id} onChange={(e) => handleItemChange(idx, e)} placeholder="Select medicine" />
                      </td>
                      <td className="py-2 pr-2">
                        <InputField name="batch_no" value={item.batch_no} onChange={(e) => handleItemChange(idx, e)} placeholder="Batch" />
                      </td>
                      <td className="py-2 pr-2">
                        <InputField name="quantity" type="number" value={item.quantity} onChange={(e) => handleItemChange(idx, e)} placeholder="0" />
                        {warning && <p className="text-xs text-orange-500 mt-1">{warning}</p>}
                      </td>
                      <td className="py-2 pr-2">
                        <InputField name="unit_price" type="number" value={item.unit_price} onChange={(e) => handleItemChange(idx, e)} placeholder="0.00" />
                      </td>
                      <td className="py-2 text-right font-medium text-gray-800">{formatCurrency(calcSubtotal(item.quantity, item.unit_price))}</td>
                      <td className="py-2 text-center">
                        {items.length > 1 && (
                          <button type="button" onClick={() => removeItem(idx)} className="text-red-400 hover:text-red-600 text-lg">×</button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col md:flex-row justify-between mt-6 gap-4">
            <div className="max-w-md flex-1">
              <TextareaField label="Notes" name="notes" value={form.notes} onChange={handleFormChange} rows={2} />
            </div>
            <div className="bg-gray-50 rounded-lg p-4 min-w-[250px] space-y-2">
              <div className="flex justify-between text-sm"><span className="text-gray-500">Subtotal</span><span className="font-medium">{formatCurrency(subtotal)}</span></div>
              <div className="flex justify-between text-sm items-center gap-3">
                <span className="text-gray-500">Discount</span>
                <InputField name="discount" type="number" value={form.discount} onChange={handleFormChange} className="w-28" />
              </div>
              <hr className="border-gray-200" />
              <div className="flex justify-between"><span className="text-gray-700 font-semibold">Grand Total</span><span className="text-xl font-bold text-gray-800">{formatCurrency(grandTotal)}</span></div>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button type="submit" loading={loading}>Complete Sale</Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/sales')}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}

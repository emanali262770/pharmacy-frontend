import { useParams } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';
import { formatCurrency, formatDate } from '../../utils/helpers';

const dummyMedicine = {
  id: 1, medicine_name: 'Paracetamol 500mg', generic_name: 'Acetaminophen', brand_name: 'Tylenol',
  category: 'Analgesics', supplier: 'MedSupply Co.', batch_no: 'BT-20260301', barcode: '123456789012',
  dosage_form: 'Tablet', strength: '500mg', unit: 'Strip', purchase_price: 2.50, sale_price: 5.00,
  stock_quantity: 500, minimum_stock: 50, expiry_date: '2027-06-15', manufacture_date: '2026-01-10',
  description: 'Pain reliever and fever reducer. Commonly used for headaches, muscle aches, arthritis, and fevers.',
  status: 'active',
};

export default function ViewMedicinePage() {
  const { id } = useParams();
  const med = dummyMedicine;

  const sections = [
    { title: 'Basic Information', fields: [
      { label: 'Medicine Name', value: med.medicine_name },
      { label: 'Generic Name', value: med.generic_name },
      { label: 'Brand Name', value: med.brand_name },
      { label: 'Category', value: med.category },
      { label: 'Supplier', value: med.supplier },
      { label: 'Batch No', value: med.batch_no },
      { label: 'Barcode', value: med.barcode },
    ]},
    { title: 'Properties', fields: [
      { label: 'Dosage Form', value: med.dosage_form },
      { label: 'Strength', value: med.strength },
      { label: 'Unit', value: med.unit },
    ]},
    { title: 'Pricing & Stock', fields: [
      { label: 'Purchase Price', value: formatCurrency(med.purchase_price) },
      { label: 'Sale Price', value: formatCurrency(med.sale_price) },
      { label: 'Stock Quantity', value: med.stock_quantity },
      { label: 'Minimum Stock', value: med.minimum_stock },
    ]},
    { title: 'Dates', fields: [
      { label: 'Expiry Date', value: formatDate(med.expiry_date) },
      { label: 'Manufacture Date', value: formatDate(med.manufacture_date) },
    ]},
  ];

  return (
    <div>
      <PageHeader
        title="Medicine Details"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Medicines', path: '/medicines' }, { label: 'Medicine Details' }]}
        actions={<Button to={`/medicines/edit/${id}`} variant="secondary">Edit Medicine</Button>}
      />
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-3xl space-y-6">
        {sections.map((section) => (
          <div key={section.title}>
            <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">{section.title}</h3>
            <dl className="divide-y divide-gray-100">
              {section.fields.map((f) => (
                <div key={f.label} className="flex py-2.5">
                  <dt className="w-44 text-sm font-medium text-gray-500">{f.label}</dt>
                  <dd className="text-sm text-gray-800">{f.value || '—'}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">Status & Description</h3>
          <div className="flex py-2.5">
            <dt className="w-44 text-sm font-medium text-gray-500">Status</dt>
            <dd><StatusBadge status={med.status} /></dd>
          </div>
          {med.description && (
            <div className="mt-2">
              <dt className="text-sm font-medium text-gray-500 mb-1">Description</dt>
              <dd className="text-sm text-gray-700 bg-gray-50 rounded-lg p-3">{med.description}</dd>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

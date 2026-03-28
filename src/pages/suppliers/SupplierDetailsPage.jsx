import { useParams } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';

const dummySupplier = {
  id: 1, supplier_name: 'MedSupply Co.', contact_person: 'Ahmed Khan', email: 'ahmed@medsupply.com',
  phone_number: '+1 555 100 2001', address: '123 Medical Ave', city: 'New York', country: 'USA',
  notes: 'Primary supplier for analgesics and antibiotics. Reliable with fast delivery.',
  status: 'active', total_medicines: 45, total_purchases: 128,
};

export default function SupplierDetailsPage() {
  const { id } = useParams();
  const s = dummySupplier;

  const fields = [
    { label: 'Supplier Name', value: s.supplier_name },
    { label: 'Contact Person', value: s.contact_person },
    { label: 'Email', value: s.email },
    { label: 'Phone Number', value: s.phone_number },
    { label: 'Address', value: s.address },
    { label: 'City', value: s.city },
    { label: 'Country', value: s.country },
    { label: 'Notes', value: s.notes },
  ];

  return (
    <div>
      <PageHeader
        title="Supplier Details"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Suppliers', path: '/suppliers' }, { label: 'Supplier Details' }]}
        actions={<Button to={`/suppliers/edit/${id}`} variant="secondary">Edit Supplier</Button>}
      />
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-3xl">
        <dl className="divide-y divide-gray-100">
          {fields.map((f) => (
            <div key={f.label} className="flex py-3">
              <dt className="w-44 text-sm font-medium text-gray-500">{f.label}</dt>
              <dd className="text-sm text-gray-800">{f.value || '—'}</dd>
            </div>
          ))}
          <div className="flex py-3">
            <dt className="w-44 text-sm font-medium text-gray-500">Status</dt>
            <dd><StatusBadge status={s.status} /></dd>
          </div>
        </dl>
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-blue-700">{s.total_medicines}</p>
            <p className="text-sm text-blue-600">Linked Medicines</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-green-700">{s.total_purchases}</p>
            <p className="text-sm text-green-600">Total Purchases</p>
          </div>
        </div>
      </div>
    </div>
  );
}

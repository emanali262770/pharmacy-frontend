import { useParams } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';
import { formatDate } from '../../utils/helpers';

const dummyCustomer = {
  id: 1, customer_name: 'John Doe', phone_number: '+1 555 200 3001', email: 'john.doe@email.com',
  address: '45 Oak Street, New York', gender: 'Male', date_of_birth: '1985-06-15',
  notes: 'Regular customer, prefers generic medications', status: 'active', total_purchases: 42,
};

export default function CustomerDetailsPage() {
  const { id } = useParams();
  const c = dummyCustomer;

  const fields = [
    { label: 'Customer Name', value: c.customer_name },
    { label: 'Phone Number', value: c.phone_number },
    { label: 'Email', value: c.email },
    { label: 'Address', value: c.address },
    { label: 'Gender', value: c.gender },
    { label: 'Date of Birth', value: formatDate(c.date_of_birth) },
    { label: 'Notes', value: c.notes },
  ];

  return (
    <div>
      <PageHeader
        title="Customer Details"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Customers', path: '/customers' }, { label: 'Customer Details' }]}
        actions={<Button to={`/customers/edit/${id}`} variant="secondary">Edit Customer</Button>}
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
            <dd><StatusBadge status={c.status} /></dd>
          </div>
        </dl>
        <div className="bg-indigo-50 rounded-lg p-4 text-center mt-6">
          <p className="text-2xl font-bold text-indigo-700">{c.total_purchases}</p>
          <p className="text-sm text-indigo-600">Total Purchases</p>
        </div>
      </div>
    </div>
  );
}

import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import InputField from '../../components/forms/InputField';
import SelectField from '../../components/forms/SelectField';
import TextareaField from '../../components/forms/TextareaField';
import Button from '../../components/common/Button';
import useForm from '../../hooks/useForm';
import { STATUS_OPTIONS, GENDER_OPTIONS } from '../../constants';
import { validateRequired, validatePhone } from '../../utils/validators';

const dummyCustomer = { customer_name: 'John Doe', phone_number: '+1 555 200 3001', email: 'john.doe@email.com', address: '45 Oak Street, New York', gender: 'male', date_of_birth: '1985-06-15', notes: 'Regular customer, prefers generic medications', status: 'active' };

const validate = (values) => {
  const errors = {};
  const err = validateRequired(values.customer_name, 'Customer name');
  if (err) errors.customer_name = err;
  if (values.phone_number) { const p = validatePhone(values.phone_number); if (p) errors.phone_number = p; }
  return errors;
};

export default function EditCustomerPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { values, errors, handleChange, handleBlur, handleSubmit, submitting } = useForm(dummyCustomer, validate);

  const onSubmit = async (data) => {
    console.log('Update customer', id, data);
    navigate('/customers');
  };

  return (
    <div>
      <PageHeader
        title="Edit Customer"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Customers', path: '/customers' }, { label: 'Edit Customer' }]}
      />
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-3xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField label="Customer Name" name="customer_name" value={values.customer_name} onChange={handleChange} onBlur={handleBlur} error={errors.customer_name} required />
          <InputField label="Phone Number" name="phone_number" value={values.phone_number} onChange={handleChange} onBlur={handleBlur} error={errors.phone_number} />
          <InputField label="Email" name="email" type="email" value={values.email} onChange={handleChange} />
          <InputField label="Address" name="address" value={values.address} onChange={handleChange} />
          <SelectField label="Gender" name="gender" options={GENDER_OPTIONS} value={values.gender} onChange={handleChange} />
          <InputField label="Date of Birth" name="date_of_birth" type="date" value={values.date_of_birth} onChange={handleChange} />
          <SelectField label="Status" name="status" options={STATUS_OPTIONS} value={values.status} onChange={handleChange} />
        </div>
        <div className="mt-4">
          <TextareaField label="Notes" name="notes" value={values.notes} onChange={handleChange} />
        </div>
        <div className="flex gap-3 mt-6">
          <Button type="submit" loading={submitting}>Update Customer</Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/customers')}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}

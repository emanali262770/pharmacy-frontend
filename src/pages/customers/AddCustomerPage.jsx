import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import InputField from '../../components/forms/InputField';
import SelectField from '../../components/forms/SelectField';
import TextareaField from '../../components/forms/TextareaField';
import Button from '../../components/common/Button';
import useForm from '../../hooks/useForm';
import { STATUS_OPTIONS, GENDER_OPTIONS } from '../../constants';
import { validateRequired, validatePhone } from '../../utils/validators';

const initialValues = { customer_name: '', phone_number: '', email: '', address: '', gender: '', date_of_birth: '', notes: '', status: 'active' };

const validate = (values) => {
  const errors = {};
  const err = validateRequired(values.customer_name, 'Customer name');
  if (err) errors.customer_name = err;
  if (values.phone_number) { const p = validatePhone(values.phone_number); if (p) errors.phone_number = p; }
  return errors;
};

export default function AddCustomerPage() {
  const navigate = useNavigate();
  const { values, errors, handleChange, handleBlur, handleSubmit, submitting } = useForm(initialValues, validate);

  const onSubmit = async (data) => {
    console.log('Create customer:', data);
    navigate('/customers');
  };

  return (
    <div>
      <PageHeader
        title="Add Customer"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Customers', path: '/customers' }, { label: 'Add Customer' }]}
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
          <Button type="submit" loading={submitting}>Save Customer</Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/customers')}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}

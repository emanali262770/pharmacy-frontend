import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import InputField from '../../components/forms/InputField';
import SelectField from '../../components/forms/SelectField';
import TextareaField from '../../components/forms/TextareaField';
import Button from '../../components/common/Button';
import useForm from '../../hooks/useForm';
import { STATUS_OPTIONS } from '../../constants';
import { validateRequired, validateEmail, validatePhone } from '../../utils/validators';

const initialValues = { supplier_name: '', contact_person: '', email: '', phone_number: '', address: '', city: '', country: '', notes: '', status: 'active' };

const validate = (values) => {
  const errors = {};
  const req = (v, n) => validateRequired(v, n);
  if (req(values.supplier_name, 'Supplier name')) errors.supplier_name = req(values.supplier_name, 'Supplier name');
  if (values.email) { const e = validateEmail(values.email); if (e) errors.email = e; }
  if (values.phone_number) { const p = validatePhone(values.phone_number); if (p) errors.phone_number = p; }
  return errors;
};

export default function AddSupplierPage() {
  const navigate = useNavigate();
  const { values, errors, handleChange, handleBlur, handleSubmit, submitting } = useForm(initialValues, validate);

  const onSubmit = async (data) => {
    console.log('Create supplier:', data);
    navigate('/suppliers');
  };

  return (
    <div>
      <PageHeader
        title="Add Supplier"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Suppliers', path: '/suppliers' }, { label: 'Add Supplier' }]}
      />
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-3xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField label="Supplier Name" name="supplier_name" value={values.supplier_name} onChange={handleChange} onBlur={handleBlur} error={errors.supplier_name} required />
          <InputField label="Contact Person" name="contact_person" value={values.contact_person} onChange={handleChange} />
          <InputField label="Email" name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={errors.email} />
          <InputField label="Phone Number" name="phone_number" value={values.phone_number} onChange={handleChange} onBlur={handleBlur} error={errors.phone_number} />
          <InputField label="Address" name="address" value={values.address} onChange={handleChange} />
          <InputField label="City" name="city" value={values.city} onChange={handleChange} />
          <InputField label="Country" name="country" value={values.country} onChange={handleChange} />
          <SelectField label="Status" name="status" options={STATUS_OPTIONS} value={values.status} onChange={handleChange} />
        </div>
        <div className="mt-4">
          <TextareaField label="Notes" name="notes" value={values.notes} onChange={handleChange} />
        </div>
        <div className="flex gap-3 mt-6">
          <Button type="submit" loading={submitting}>Save Supplier</Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/suppliers')}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}

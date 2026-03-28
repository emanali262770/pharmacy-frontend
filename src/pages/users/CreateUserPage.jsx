import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import InputField from '../../components/forms/InputField';
import SelectField from '../../components/forms/SelectField';
import Button from '../../components/common/Button';
import useForm from '../../hooks/useForm';
import { STATUS_OPTIONS } from '../../constants';
import { validateRequired, validateEmail, validatePhone, validatePassword } from '../../utils/validators';

const roleOptions = [
  { value: '1', label: 'Super Admin' },
  { value: '2', label: 'Manager' },
  { value: '3', label: 'Pharmacist' },
  { value: '4', label: 'Cashier' },
];

const initialValues = {
  full_name: '',
  username: '',
  email: '',
  phone_number: '',
  password: '',
  role_id: '',
  status: 'active',
};

const validate = (values) => {
  const errors = {};
  const req = (v, n) => validateRequired(v, n);
  if (req(values.full_name, 'Full name')) errors.full_name = req(values.full_name, 'Full name');
  if (req(values.username, 'Username')) errors.username = req(values.username, 'Username');
  const emailErr = validateEmail(values.email);
  if (emailErr) errors.email = emailErr;
  const phoneErr = validatePhone(values.phone_number);
  if (phoneErr) errors.phone_number = phoneErr;
  const pwErr = validatePassword(values.password);
  if (pwErr) errors.password = pwErr;
  if (req(values.role_id, 'Role')) errors.role_id = req(values.role_id, 'Role');
  return errors;
};

export default function CreateUserPage() {
  const navigate = useNavigate();
  const { values, errors, handleChange, handleBlur, handleSubmit, submitting } = useForm(initialValues, validate);

  const onSubmit = async (data) => {
    // await userService.createUser(data);
    console.log('Create user:', data);
    navigate('/users');
  };

  return (
    <div>
      <PageHeader
        title="Create User"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Users', path: '/users' }, { label: 'Create User' }]}
      />
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-3xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField label="Full Name" name="full_name" value={values.full_name} onChange={handleChange} onBlur={handleBlur} error={errors.full_name} required />
          <InputField label="Username" name="username" value={values.username} onChange={handleChange} onBlur={handleBlur} error={errors.username} required />
          <InputField label="Email" name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={errors.email} required />
          <InputField label="Phone Number" name="phone_number" value={values.phone_number} onChange={handleChange} onBlur={handleBlur} error={errors.phone_number} />
          <InputField label="Password" name="password" type="password" value={values.password} onChange={handleChange} onBlur={handleBlur} error={errors.password} required />
          <SelectField label="Role" name="role_id" options={roleOptions} value={values.role_id} onChange={handleChange} onBlur={handleBlur} error={errors.role_id} required />
          <SelectField label="Status" name="status" options={STATUS_OPTIONS} value={values.status} onChange={handleChange} />
        </div>
        <div className="flex gap-3 mt-6">
          <Button type="submit" loading={submitting}>Save User</Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/users')}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}

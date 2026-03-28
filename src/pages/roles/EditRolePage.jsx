import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import InputField from '../../components/forms/InputField';
import SelectField from '../../components/forms/SelectField';
import TextareaField from '../../components/forms/TextareaField';
import Button from '../../components/common/Button';
import useForm from '../../hooks/useForm';
import { STATUS_OPTIONS } from '../../constants';
import { validateRequired } from '../../utils/validators';

const dummyRole = { role_name: 'Manager', description: 'Manage pharmacy operations and staff', status: 'active' };

const validate = (values) => {
  const errors = {};
  const err = validateRequired(values.role_name, 'Role name');
  if (err) errors.role_name = err;
  return errors;
};

export default function EditRolePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { values, errors, handleChange, handleBlur, handleSubmit, submitting } = useForm(dummyRole, validate);

  const onSubmit = async (data) => {
    // await roleService.updateRole(id, data);
    console.log('Update role', id, data);
    navigate('/roles');
  };

  return (
    <div>
      <PageHeader
        title="Edit Role"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Roles', path: '/roles' }, { label: 'Edit Role' }]}
      />
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-xl space-y-4">
        <InputField label="Role Name" name="role_name" value={values.role_name} onChange={handleChange} onBlur={handleBlur} error={errors.role_name} required />
        <TextareaField label="Description" name="description" value={values.description} onChange={handleChange} />
        <SelectField label="Status" name="status" options={STATUS_OPTIONS} value={values.status} onChange={handleChange} />
        <div className="flex gap-3 pt-2">
          <Button type="submit" loading={submitting}>Update Role</Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/roles')}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}

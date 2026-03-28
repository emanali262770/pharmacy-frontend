import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import InputField from '../../components/forms/InputField';
import SelectField from '../../components/forms/SelectField';
import TextareaField from '../../components/forms/TextareaField';
import Button from '../../components/common/Button';
import useForm from '../../hooks/useForm';
import { STATUS_OPTIONS } from '../../constants';
import { validateRequired } from '../../utils/validators';

const initialValues = { category_name: '', description: '', status: 'active' };
const validate = (values) => {
  const errors = {};
  const err = validateRequired(values.category_name, 'Category name');
  if (err) errors.category_name = err;
  return errors;
};

export default function AddCategoryPage() {
  const navigate = useNavigate();
  const { values, errors, handleChange, handleBlur, handleSubmit, submitting } = useForm(initialValues, validate);

  const onSubmit = async (data) => {
    console.log('Create category:', data);
    navigate('/categories');
  };

  return (
    <div>
      <PageHeader
        title="Add Category"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Categories', path: '/categories' }, { label: 'Add Category' }]}
      />
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-xl space-y-4">
        <InputField label="Category Name" name="category_name" value={values.category_name} onChange={handleChange} onBlur={handleBlur} error={errors.category_name} required />
        <TextareaField label="Description" name="description" value={values.description} onChange={handleChange} />
        <SelectField label="Status" name="status" options={STATUS_OPTIONS} value={values.status} onChange={handleChange} />
        <div className="flex gap-3 pt-2">
          <Button type="submit" loading={submitting}>Save Category</Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/categories')}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}

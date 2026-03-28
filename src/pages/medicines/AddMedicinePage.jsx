import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import InputField from '../../components/forms/InputField';
import SelectField from '../../components/forms/SelectField';
import TextareaField from '../../components/forms/TextareaField';
import Button from '../../components/common/Button';
import useForm from '../../hooks/useForm';
import { STATUS_OPTIONS, DOSAGE_FORM_OPTIONS, UNIT_OPTIONS } from '../../constants';
import { validateRequired, validatePositiveNumber } from '../../utils/validators';

const categoryOptions = [
  { value: '1', label: 'Analgesics' },
  { value: '2', label: 'Antibiotics' },
  { value: '3', label: 'Antacids' },
  { value: '4', label: 'Vitamins' },
  { value: '5', label: 'Cardiovascular' },
];

const supplierOptions = [
  { value: '1', label: 'MedSupply Co.' },
  { value: '2', label: 'PharmaDist Inc.' },
  { value: '3', label: 'HealthCare Ltd.' },
  { value: '4', label: 'Global Pharma' },
];

const initialValues = {
  medicine_name: '', generic_name: '', brand_name: '', category_id: '', supplier_id: '',
  batch_no: '', barcode: '', dosage_form: '', strength: '', unit: '',
  purchase_price: '', sale_price: '', stock_quantity: '', minimum_stock: '',
  expiry_date: '', manufacture_date: '', description: '', status: 'active',
};

const validate = (values) => {
  const errors = {};
  const req = (v, n) => validateRequired(v, n);
  if (req(values.medicine_name, 'Medicine name')) errors.medicine_name = req(values.medicine_name, 'Medicine name');
  if (req(values.category_id, 'Category')) errors.category_id = req(values.category_id, 'Category');
  if (req(values.supplier_id, 'Supplier')) errors.supplier_id = req(values.supplier_id, 'Supplier');
  const ppErr = validatePositiveNumber(values.purchase_price, 'Purchase price');
  if (ppErr) errors.purchase_price = ppErr;
  const spErr = validatePositiveNumber(values.sale_price, 'Sale price');
  if (spErr) errors.sale_price = spErr;
  const sqErr = validatePositiveNumber(values.stock_quantity, 'Stock quantity');
  if (sqErr) errors.stock_quantity = sqErr;
  if (req(values.expiry_date, 'Expiry date')) errors.expiry_date = req(values.expiry_date, 'Expiry date');
  return errors;
};

export default function AddMedicinePage() {
  const navigate = useNavigate();
  const { values, errors, handleChange, handleBlur, handleSubmit, submitting } = useForm(initialValues, validate);

  const onSubmit = async (data) => {
    // await medicineService.createMedicine(data);
    console.log('Add medicine:', data);
    navigate('/medicines');
  };

  return (
    <div>
      <PageHeader
        title="Add Medicine"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Medicines', path: '/medicines' }, { label: 'Add Medicine' }]}
      />
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-4xl space-y-6">
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">Basic Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <InputField label="Medicine Name" name="medicine_name" value={values.medicine_name} onChange={handleChange} onBlur={handleBlur} error={errors.medicine_name} required />
            <InputField label="Generic Name" name="generic_name" value={values.generic_name} onChange={handleChange} />
            <InputField label="Brand Name" name="brand_name" value={values.brand_name} onChange={handleChange} />
            <SelectField label="Category" name="category_id" options={categoryOptions} value={values.category_id} onChange={handleChange} onBlur={handleBlur} error={errors.category_id} required />
            <SelectField label="Supplier" name="supplier_id" options={supplierOptions} value={values.supplier_id} onChange={handleChange} onBlur={handleBlur} error={errors.supplier_id} required />
            <InputField label="Batch No" name="batch_no" value={values.batch_no} onChange={handleChange} />
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">Properties</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <InputField label="Barcode" name="barcode" value={values.barcode} onChange={handleChange} />
            <SelectField label="Dosage Form" name="dosage_form" options={DOSAGE_FORM_OPTIONS} value={values.dosage_form} onChange={handleChange} />
            <InputField label="Strength" name="strength" value={values.strength} onChange={handleChange} placeholder="e.g. 500mg" />
            <SelectField label="Unit" name="unit" options={UNIT_OPTIONS} value={values.unit} onChange={handleChange} />
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">Pricing & Stock</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <InputField label="Purchase Price" name="purchase_price" type="number" value={values.purchase_price} onChange={handleChange} onBlur={handleBlur} error={errors.purchase_price} required />
            <InputField label="Sale Price" name="sale_price" type="number" value={values.sale_price} onChange={handleChange} onBlur={handleBlur} error={errors.sale_price} required />
            <InputField label="Stock Quantity" name="stock_quantity" type="number" value={values.stock_quantity} onChange={handleChange} onBlur={handleBlur} error={errors.stock_quantity} required />
            <InputField label="Minimum Stock" name="minimum_stock" type="number" value={values.minimum_stock} onChange={handleChange} />
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">Dates & Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <InputField label="Expiry Date" name="expiry_date" type="date" value={values.expiry_date} onChange={handleChange} onBlur={handleBlur} error={errors.expiry_date} required />
            <InputField label="Manufacture Date" name="manufacture_date" type="date" value={values.manufacture_date} onChange={handleChange} />
            <SelectField label="Status" name="status" options={STATUS_OPTIONS} value={values.status} onChange={handleChange} />
          </div>
          <div className="mt-4">
            <TextareaField label="Description" name="description" value={values.description} onChange={handleChange} />
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button type="submit" loading={submitting}>Save Medicine</Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/medicines')}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}

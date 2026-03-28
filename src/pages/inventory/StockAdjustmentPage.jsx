import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import SelectField from '../../components/forms/SelectField';
import InputField from '../../components/forms/InputField';
import TextareaField from '../../components/forms/TextareaField';
import Button from '../../components/common/Button';
import useForm from '../../hooks/useForm';
import { ADJUSTMENT_TYPE_OPTIONS } from '../../constants';
import { validateRequired, validatePositiveNumber } from '../../utils/validators';

const dummyMedicines = [
  { value: '1', label: 'Paracetamol 500mg' },
  { value: '2', label: 'Amoxicillin 250mg' },
  { value: '3', label: 'Omeprazole 20mg' },
  { value: '4', label: 'Cetirizine 10mg' },
  { value: '5', label: 'Ibuprofen 400mg' },
  { value: '6', label: 'Metformin 500mg' },
  { value: '7', label: 'Losartan 50mg' },
];

const initialValues = {
  medicine_id: '',
  adjustment_type: '',
  quantity: '',
  reason: '',
  notes: '',
};

const validate = (values) => {
  const errors = {};
  errors.medicine_id = validateRequired(values.medicine_id, 'Medicine');
  errors.adjustment_type = validateRequired(values.adjustment_type, 'Adjustment type');
  errors.quantity = validatePositiveNumber(values.quantity, 'Quantity');
  errors.reason = validateRequired(values.reason, 'Reason');
  Object.keys(errors).forEach((key) => {
    if (!errors[key]) delete errors[key];
  });
  return errors;
};

export default function StockAdjustmentPage() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      navigate('/inventory');
    }, 1200);
  };

  const { values, errors, touched, handleChange, handleBlur, handleSubmit, submitting } = useForm(
    initialValues,
    validate,
    onSubmit
  );

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="bg-green-100 text-green-800 rounded-full p-4 mb-4">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
        </div>
        <h2 className="text-xl font-semibold text-gray-800 mb-1">Stock Adjusted Successfully</h2>
        <p className="text-gray-500">Redirecting to inventory...</p>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Stock Adjustment"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Inventory', path: '/inventory' }, { label: 'Stock Adjustment' }]}
      />
      <div className="bg-white rounded-lg shadow p-6 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-5">
          <SelectField
            label="Medicine"
            name="medicine_id"
            value={values.medicine_id}
            onChange={handleChange}
            onBlur={handleBlur}
            options={dummyMedicines}
            placeholder="Select medicine"
            error={touched.medicine_id && errors.medicine_id}
            required
          />
          <SelectField
            label="Adjustment Type"
            name="adjustment_type"
            value={values.adjustment_type}
            onChange={handleChange}
            onBlur={handleBlur}
            options={ADJUSTMENT_TYPE_OPTIONS}
            placeholder="Select type"
            error={touched.adjustment_type && errors.adjustment_type}
            required
          />
          <InputField
            label="Quantity"
            name="quantity"
            type="number"
            value={values.quantity}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.quantity && errors.quantity}
            required
          />
          <InputField
            label="Reason"
            name="reason"
            value={values.reason}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.reason && errors.reason}
            placeholder="e.g. Damaged stock, Expired, Returned by customer"
            required
          />
          <TextareaField
            label="Notes"
            name="notes"
            value={values.notes}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Additional details (optional)"
          />
          <div className="flex gap-3 pt-2">
            <Button type="submit" loading={submitting}>Submit Adjustment</Button>
            <Button type="button" variant="secondary" onClick={() => navigate('/inventory')}>Cancel</Button>
          </div>
        </form>
      </div>
    </div>
  );
}

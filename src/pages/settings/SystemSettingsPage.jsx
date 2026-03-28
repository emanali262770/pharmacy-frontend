import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import InputField from '../../components/forms/InputField';
import SelectField from '../../components/forms/SelectField';
import Button from '../../components/common/Button';
import useForm from '../../hooks/useForm';
import { LANGUAGE_OPTIONS, DATE_FORMAT_OPTIONS } from '../../constants';
import { validateRequired, validatePositiveNumber } from '../../utils/validators';

const initialValues = {
  language: 'en',
  date_format: 'YYYY-MM-DD',
  invoice_prefix: 'INV-',
  purchase_prefix: 'PO-',
  low_stock_threshold: '10',
  expiry_alert_days: '90',
};

const validate = (values) => {
  const errors = {};
  errors.language = validateRequired(values.language, 'Language');
  errors.date_format = validateRequired(values.date_format, 'Date format');
  errors.invoice_prefix = validateRequired(values.invoice_prefix, 'Invoice prefix');
  errors.purchase_prefix = validateRequired(values.purchase_prefix, 'Purchase prefix');
  errors.low_stock_threshold = validatePositiveNumber(values.low_stock_threshold, 'Low stock threshold');
  errors.expiry_alert_days = validatePositiveNumber(values.expiry_alert_days, 'Expiry alert days');
  Object.keys(errors).forEach((key) => {
    if (!errors[key]) delete errors[key];
  });
  return errors;
};

export default function SystemSettingsPage() {
  const [saved, setSaved] = useState(false);

  const onSubmit = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const { values, errors, touched, handleChange, handleBlur, handleSubmit, submitting } = useForm(
    initialValues,
    validate,
    onSubmit
  );

  return (
    <div>
      <PageHeader
        title="System Settings"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Settings' }, { label: 'System Settings' }]}
      />

      {saved && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4">
          System settings saved successfully.
        </div>
      )}

      <div className="bg-white rounded-lg shadow p-6 max-w-3xl">
        <form onSubmit={handleSubmit} className="space-y-5">
          <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Localization</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SelectField
              label="Language"
              name="language"
              value={values.language}
              onChange={handleChange}
              onBlur={handleBlur}
              options={LANGUAGE_OPTIONS}
              error={touched.language && errors.language}
              required
            />
            <SelectField
              label="Date Format"
              name="date_format"
              value={values.date_format}
              onChange={handleChange}
              onBlur={handleBlur}
              options={DATE_FORMAT_OPTIONS}
              error={touched.date_format && errors.date_format}
              required
            />
          </div>

          <h3 className="text-lg font-semibold text-gray-800 border-b pb-2 pt-2">Prefixes</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label="Invoice Prefix"
              name="invoice_prefix"
              value={values.invoice_prefix}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.invoice_prefix && errors.invoice_prefix}
              required
            />
            <InputField
              label="Purchase Order Prefix"
              name="purchase_prefix"
              value={values.purchase_prefix}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.purchase_prefix && errors.purchase_prefix}
              required
            />
          </div>

          <h3 className="text-lg font-semibold text-gray-800 border-b pb-2 pt-2">Alerts</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label="Low Stock Threshold"
              name="low_stock_threshold"
              type="number"
              value={values.low_stock_threshold}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.low_stock_threshold && errors.low_stock_threshold}
              required
            />
            <InputField
              label="Expiry Alert Days"
              name="expiry_alert_days"
              type="number"
              value={values.expiry_alert_days}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.expiry_alert_days && errors.expiry_alert_days}
              placeholder="Days before expiry to alert"
              required
            />
          </div>

          <div className="pt-2">
            <Button type="submit" loading={submitting}>Save System Settings</Button>
          </div>
        </form>
      </div>
    </div>
  );
}

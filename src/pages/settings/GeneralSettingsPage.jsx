import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import InputField from '../../components/forms/InputField';
import TextareaField from '../../components/forms/TextareaField';
import SelectField from '../../components/forms/SelectField';
import Button from '../../components/common/Button';
import useForm from '../../hooks/useForm';
import { CURRENCY_OPTIONS, TIMEZONE_OPTIONS } from '../../constants';
import { validateRequired, validateEmail, validatePhone } from '../../utils/validators';

const initialValues = {
  pharmacy_name: 'City Care Pharmacy',
  phone: '+92-300-1234567',
  email: 'info@citycarepharmacy.com',
  address: '123 Main Street, Block B, Gulberg III, Lahore, Pakistan',
  currency: 'PKR',
  timezone: 'Asia/Karachi',
  logo_url: '',
};

const validate = (values) => {
  const errors = {};
  errors.pharmacy_name = validateRequired(values.pharmacy_name, 'Pharmacy name');
  errors.phone = validatePhone(values.phone);
  errors.email = validateEmail(values.email);
  errors.address = validateRequired(values.address, 'Address');
  errors.currency = validateRequired(values.currency, 'Currency');
  errors.timezone = validateRequired(values.timezone, 'Timezone');
  Object.keys(errors).forEach((key) => {
    if (!errors[key]) delete errors[key];
  });
  return errors;
};

export default function GeneralSettingsPage() {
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
        title="General Settings"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Settings' }, { label: 'General Settings' }]}
      />

      {saved && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4">
          Settings saved successfully.
        </div>
      )}

      <div className="bg-white rounded-lg shadow p-6 max-w-3xl">
        <form onSubmit={handleSubmit} className="space-y-5">
          <InputField
            label="Pharmacy Name"
            name="pharmacy_name"
            value={values.pharmacy_name}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.pharmacy_name && errors.pharmacy_name}
            required
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label="Phone"
              name="phone"
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.phone && errors.phone}
              required
            />
            <InputField
              label="Email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.email && errors.email}
              required
            />
          </div>
          <TextareaField
            label="Address"
            name="address"
            value={values.address}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.address && errors.address}
            required
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SelectField
              label="Currency"
              name="currency"
              value={values.currency}
              onChange={handleChange}
              onBlur={handleBlur}
              options={CURRENCY_OPTIONS}
              error={touched.currency && errors.currency}
              required
            />
            <SelectField
              label="Timezone"
              name="timezone"
              value={values.timezone}
              onChange={handleChange}
              onBlur={handleBlur}
              options={TIMEZONE_OPTIONS}
              error={touched.timezone && errors.timezone}
              required
            />
          </div>
          <InputField
            label="Logo URL"
            name="logo_url"
            value={values.logo_url}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="https://example.com/logo.png"
          />
          <div className="pt-2">
            <Button type="submit" loading={submitting}>Save Settings</Button>
          </div>
        </form>
      </div>
    </div>
  );
}

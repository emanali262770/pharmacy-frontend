import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import InputField from '../../components/forms/InputField';
import Button from '../../components/common/Button';
import { validatePassword, validateConfirmPassword } from '../../utils/validators';

export default function ChangePasswordPage() {
  const [form, setForm] = useState({ current_password: '', new_password: '', confirm_password: '' });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.current_password) errs.current_password = 'Current password is required';
    const pwErr = validatePassword(form.new_password);
    if (pwErr) errs.new_password = pwErr;
    const cpErr = validateConfirmPassword(form.new_password, form.confirm_password);
    if (cpErr) errs.confirm_password = cpErr;
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (success) setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    try {
      // await authService.changePassword(form);
      setSuccess('Password changed successfully.');
      setForm({ current_password: '', new_password: '', confirm_password: '' });
    } catch {
      setErrors({ current_password: 'Failed to change password.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Change Password"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Change Password' }]}
      />
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-md space-y-4">
        {success && <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">{success}</div>}
        <InputField label="Current Password" name="current_password" type="password" value={form.current_password} onChange={handleChange} error={errors.current_password} required />
        <InputField label="New Password" name="new_password" type="password" value={form.new_password} onChange={handleChange} error={errors.new_password} required />
        <InputField label="Confirm Password" name="confirm_password" type="password" value={form.confirm_password} onChange={handleChange} error={errors.confirm_password} required />
        <div className="flex gap-3 pt-2">
          <Button type="submit" loading={loading}>Update Password</Button>
        </div>
      </form>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import SelectField from '../../components/forms/SelectField';
import Button from '../../components/common/Button';
import { PERMISSION_MODULES, PERMISSION_ACTIONS } from '../../constants';

const roleOptions = [
  { value: '1', label: 'Super Admin' },
  { value: '2', label: 'Manager' },
  { value: '3', label: 'Pharmacist' },
  { value: '4', label: 'Cashier' },
  { value: '5', label: 'Viewer' },
];

const buildInitialPermissions = () => {
  const perms = {};
  PERMISSION_MODULES.forEach((mod) => {
    perms[mod] = {};
    PERMISSION_ACTIONS.forEach((action) => {
      perms[mod][action] = false;
    });
  });
  return perms;
};

export default function AssignPermissionsPage() {
  const navigate = useNavigate();
  const [roleId, setRoleId] = useState('');
  const [permissions, setPermissions] = useState(buildInitialPermissions());
  const [loading, setLoading] = useState(false);

  const handleToggle = (mod, action) => {
    setPermissions((prev) => ({
      ...prev,
      [mod]: { ...prev[mod], [action]: !prev[mod][action] },
    }));
  };

  const handleModuleToggle = (mod) => {
    const allChecked = PERMISSION_ACTIONS.every((a) => permissions[mod][a]);
    setPermissions((prev) => ({
      ...prev,
      [mod]: PERMISSION_ACTIONS.reduce((acc, a) => ({ ...acc, [a]: !allChecked }), {}),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!roleId) return;
    setLoading(true);
    try {
      const assigned = [];
      Object.entries(permissions).forEach(([mod, actions]) => {
        Object.entries(actions).forEach(([action, checked]) => {
          if (checked) assigned.push(`${mod}.${action}`);
        });
      });
      // await permissionService.assignPermissions(roleId, assigned);
      console.log('Assign permissions for role', roleId, assigned);
      navigate('/permissions');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Assign Permissions"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Permissions', path: '/permissions' }, { label: 'Assign Permissions' }]}
      />
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-4xl">
        <div className="mb-6 max-w-xs">
          <SelectField label="Select Role" name="role_id" options={roleOptions} value={roleId} onChange={(e) => setRoleId(e.target.value)} required />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-3 text-left text-xs font-semibold text-gray-500 uppercase w-40">Module</th>
                {PERMISSION_ACTIONS.map((a) => (
                  <th key={a} className="py-3 text-center text-xs font-semibold text-gray-500 uppercase w-20 capitalize">{a}</th>
                ))}
                <th className="py-3 text-center text-xs font-semibold text-gray-500 uppercase w-20">All</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {PERMISSION_MODULES.map((mod) => {
                const allChecked = PERMISSION_ACTIONS.every((a) => permissions[mod][a]);
                return (
                  <tr key={mod} className="hover:bg-gray-50">
                    <td className="py-3 text-sm font-medium text-gray-700 capitalize">{mod}</td>
                    {PERMISSION_ACTIONS.map((action) => (
                      <td key={action} className="py-3 text-center">
                        <input
                          type="checkbox"
                          checked={permissions[mod][action]}
                          onChange={() => handleToggle(mod, action)}
                          className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                        />
                      </td>
                    ))}
                    <td className="py-3 text-center">
                      <input
                        type="checkbox"
                        checked={allChecked}
                        onChange={() => handleModuleToggle(mod)}
                        className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="flex gap-3 mt-6">
          <Button type="submit" loading={loading} disabled={!roleId}>Save Permissions</Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/permissions')}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}

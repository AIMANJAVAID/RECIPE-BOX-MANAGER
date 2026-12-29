import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import * as userService from '../services/userService';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { useToast } from '../context/ToastContext';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({
    name: user?.name || '',
    preferredLanguage: user?.preferredLanguage || 'en',
  });
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('preferredLanguage', form.preferredLanguage);
      const { data } = await userService.updateProfile(fd);
      updateUser(data.user);
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-ink">Profile</h1>
        <p className="mt-1 text-muted">Manage how RECIPEBOX greets you.</p>
      </div>

      <form
        onSubmit={onSubmit}
        className="space-y-4 rounded-2xl border border-cream-dark bg-surface p-6 shadow-[var(--shadow-card)]"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-xl font-bold text-white">
            {user?.name?.[0]?.toUpperCase() || 'R'}
          </div>
          <div>
            <p className="font-semibold text-ink">{user?.name}</p>
            <p className="text-sm text-muted">{user?.email}</p>
          </div>
        </div>

        <Input
          label="Name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium">Preferred language</span>
          <select
            className="rounded-xl border border-cream-dark px-3 py-2.5"
            value={form.preferredLanguage}
            onChange={(e) => setForm({ ...form, preferredLanguage: e.target.value })}
          >
            <option value="en">English</option>
            <option value="ur">Urdu</option>
          </select>
        </label>
        <Button type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save changes'}
        </Button>
      </form>
    </div>
  );
}

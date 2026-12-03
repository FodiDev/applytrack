import { React, useEffect, useState } from 'react';
import { X } from 'lucide-react';

const EditApplicationModal = ({ application, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({
    company: '',
    position: '',
    location: '',
    date: '',
    type: 'Full-time',
    status: 'Applied',
  });

  const [error, setError] = useState('');

  useEffect(() => {
    if (application) {
      setFormData({
        company: application.company || '',
        position: application.position || '',
        location: application.location || '',
        date: application.date || '',
        type: application.type || 'Full-time',
        status: application.status || 'Applied',
      });
      setError('');
    }
  }, [application]);

  if (!application) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.company.trim() ||
      !formData.position.trim() ||
      !formData.location.trim()
    ) {
      setError('Please complete all required fields.');
      return;
    }

    onUpdate({
      ...application,
      ...formData,
      company: formData.company.trim(),
      position: formData.position.trim(),
      location: formData.location.trim(),
    });

    onClose();
  };

  const inputClass =
    'w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-application-title"
        className="max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 p-6">
          <div>
            <h2
              id="edit-application-title"
              className="text-xl font-bold text-slate-900"
            >
              Edit Application
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Update your application information.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit modal"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Company Name *
            </label>
            <input
              name="company"
              value={formData.company}
              onChange={handleChange}
              className={inputClass}
              placeholder="e.g. Google"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Job Position *
            </label>
            <input
              name="position"
              value={formData.position}
              onChange={handleChange}
              className={inputClass}
              placeholder="e.g. Junior Software Developer"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Location *
            </label>
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              className={inputClass}
              placeholder="e.g. Remote"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Application Date
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Employment Type
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className={inputClass}
            >
              {[
                'Full-time',
                'Part-time',
                'Contract',
                'Internship',
                'Graduate',
                'Freelance',
              ].map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Application Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className={inputClass}
            >
              {[
                'Applied',
                'Interview',
                'Assessment',
                'Rejected',
                'Offered',
              ].map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditApplicationModal;

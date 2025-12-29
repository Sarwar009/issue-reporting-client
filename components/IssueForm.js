import { useState } from 'react';
import axios from '../lib/api';
import { useRouter } from 'next/navigation';

const IssueForm = ({ existingIssue }) => {
  const [title, setTitle] = useState(existingIssue ? existingIssue.title : '');
  const [description, setDescription] = useState(existingIssue ? existingIssue.description : '');
  const [status, setStatus] = useState(existingIssue ? existingIssue.status : 'open');
  const [error, setError] = useState(null);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      if (existingIssue) {
        await axios.patch(`/issues/${existingIssue._id}/status`, { status });
      } else {
        await axios.post('/issues', { title, description, status });
      }
      router.push('/my-issues');
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="text-red-500">{error}</div>}
      <div>
        <label className="block text-sm font-medium">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="mt-1 block w-full border border-gray-300 rounded-md p-2"
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="mt-1 block w-full border border-gray-300 rounded-md p-2"
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md p-2"
        >
          <option value="open">Open</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>
      <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded-md">
        {existingIssue ? 'Update Issue' : 'Create Issue'}
      </button>
    </form>
  );
};

export default IssueForm;
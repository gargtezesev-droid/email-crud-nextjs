'use client';
import { useState } from 'react';
export default function Page() {
  const [email, setEmail] = useState('');
  const [emails, setEmails] = useState<string[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const handleSubmit = () => {
    if (!email) return;
    if (editIndex !== null) {
      const updatedEmails = [...emails];
      updatedEmails[editIndex] = email;
      setEmails(updatedEmails);
      setEditIndex(null);
    } else {
      setEmails([...emails, email]);
    }
    setEmail('');
  };
  const handleDelete = (index: number) => {
    const filteredEmails = emails.filter((_, i) => i !== index);
    setEmails(filteredEmails);
    if (editIndex === index) {
      setEditIndex(null);
      setEmail('');
    }
  };
  const handleEdit = (index: number) => {
    setEmail(emails[index]);
    setEditIndex(index);
  };
  return (
    <div style={{ padding: 30 }}>
      <h2>Email Input Screen</h2>
      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ padding: 8, width: 250 }}
      />
      <button
        onClick={handleSubmit}
        style={{ marginLeft: 10, padding: '8px 15px' }}
      >
        {editIndex !== null ? 'Update' : 'Submit'}
      </button>
      <hr style={{ margin: '30px 0' }} />
      <h2>Email Table</h2>
      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {emails.map((mail, index) => (
            <tr key={index}>
              <td>{mail}</td>
              <td>
                <button onClick={() => handleEdit(index)}>Edit</button>
                <button
                  onClick={() => handleDelete(index)}
                  style={{ marginLeft: 10 }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {emails.length === 0 && (
            <tr>
              <td colSpan={2} style={{ textAlign: 'center' }}>
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
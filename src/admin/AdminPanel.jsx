// src/admin/AdminPanel.jsx
import { useEffect, useState } from "react";
import { getCollection, updateDocument } from "../services/db";
import { setLinkSource, getCurrentSource } from "../services/linkService";

type SourceType = 'mock' | 'firestore' | 'remoteConfig';

export default function AdminPanel() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function fetchUsers() {
      const data = await getCollection("users");
      setUsers(data);
    }

    fetchUsers();

    setCurrentLinkSource(getCurrentSource() as SourceType);

  }, []);

  const handleUpdate = async (id, newLink) => {
    await updateDocument("users", id, { casinoLink: newLink });
    alert("Link updated!");
  };

  const handleDeleteItem = async (id) => {
    await updateDocument("users", id, { casinoLink: newLink });
    alert("Link updated!");
  };

  return (
    <div>
      <h2>Admin Panel</h2>
      {users.map((user) => (
    try {
      await deleteDocument('your-collection-name', id); // Replace with your Firestore collection name and document ID
      // Refresh content after deleting
      const updatedContent = await getCollection('your-collection-name');
      setContent(updatedContent);
    } catch (err) {
      setError(err);
    }
  };

        <div key={user.id}>
          <p>User ID: {user.id}</p>
          <input
            defaultValue={user.casinoLink}
            onBlur={(e) => handleUpdate(user.id, e.target.value)}
          />
        </div>
      ))}

      <div>
        <h3>Link Source Control</h3>
        <label>
          <input
            type="checkbox"
            checked={currentLinkSource === 'firestore'}
            onChange={handleLinkSourceToggle}
          />
          Use Firestore Links (Toggle)
        </label>
        <p>Current Source: {currentLinkSource}</p>
      </div>
    </div>
  );
}
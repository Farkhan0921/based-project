import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

export default function App() {

  // 🔗 URL API Backend PHP
  const API_URL = "http://localhost/backend-php";

  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  // Load data from PHP API
  const loadData = async () => {
    const res = await axios.get(`${API_URL}/get.php`);
    setItems(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  // Add & Update item
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editId === null) {
      // ➤ CREATE
      await axios.post(`${API_URL}/add.php`, { name });
    } else {
      // ➤ UPDATE
      await axios.post(`${API_URL}/update.php`, {
        id: editId,
        name,
      });
      setEditId(null);
    }

    setName("");
    loadData();
  };

  // Delete item
  const handleDelete = async (id) => {
    await axios.post(`${API_URL}/delete.php`, { id });
    loadData();
  };

  // Prepare edit
  const handleEdit = (item) => {
    setName(item.name);
    setEditId(item.id);
  };

  return (
    <div className="container">
      <h1 className="title">CRUD Database MySQL + PHP + React</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Masukkan nama item"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button>{editId ? "Update" : "Tambah"}</button>
      </form>

      <ul>
        {items.map((item) => (
          <li key={item.id} className="item">
            <span>{item.name}</span>
            <div>
              <button className="btn-edit" onClick={() => handleEdit(item)}>
                Edit
              </button>
              <button
                className="btn-delete"
                onClick={() => handleDelete(item.id)}
              >
                Hapus
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

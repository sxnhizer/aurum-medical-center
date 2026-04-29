import { useEffect, useState } from "react";
import axios from "axios";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";

const API = "http://127.0.0.1:8000";

const emptyForm = {
  full_name: "",
  birth_date: "",
  gender: "",
  phone: "",
  email: "",
  address: "",
  diagnosis: "",
  doctor: "",
  status: "Активный",
  photo_url: ""
};

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const loadPatients = async () => {
    const res = await axios.get(`${API}/patients?search=${search}`);
    setPatients(res.data);
  };

  useEffect(() => {
    loadPatients();
  }, []);

  useEffect(() => {
    const delay = setTimeout(() => {
      loadPatients();
    }, 300);

    return () => clearTimeout(delay);
  }, [search]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (patient) => {
    setEditingId(patient.id);

    setForm({
      full_name: patient.full_name || "",
      birth_date: patient.birth_date || "",
      gender: patient.gender || "",
      phone: patient.phone || "",
      email: patient.email || "",
      address: patient.address || "",
      diagnosis: patient.diagnosis || "",
      doctor: patient.doctor || "",
      status: patient.status || "Активный",
      photo_url: patient.photo_url || ""
    });

    setShowModal(true);
  };

  const savePatient = async () => {
    if (editingId) {
      await axios.put(`${API}/patients/${editingId}`, form);
    } else {
      await axios.post(`${API}/patients`, form);
    }

    setShowModal(false);
    setForm(emptyForm);
    setEditingId(null);
    loadPatients();
  };

  const deletePatient = async (id) => {
    const ok = window.confirm("Удалить пациента из реестра?");

    if (!ok) return;

    await axios.delete(`${API}/patients/${id}`);
    loadPatients();
  };

  return (
    <div className="page">
      <div className="top-line">
        <div>
          <h1>Реестр пациентов</h1>
          <p className="page-subtitle">
            Управление пациентами, диагнозами, статусами и медицинскими данными.
          </p>
        </div>

        <button className="add-btn" onClick={openCreateModal}>
          <FiPlus /> Новый пациент
        </button>
      </div>

      <div className="search-box">
        <input
          placeholder="Поиск по ФИО пациента..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>ФИО</th>
            <th>Дата рождения</th>
            <th>Пол</th>
            <th>Телефон</th>
            <th>Врач</th>
            <th>Статус</th>
            <th>Действия</th>
          </tr>
        </thead>

        <tbody>
          {patients.length === 0 ? (
            <tr>
              <td colSpan="8" className="empty-table">
                Пациенты пока не добавлены
              </td>
            </tr>
          ) : (
            patients.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>
                  <div className="patient-info">
                    <div className="avatar">
                      {item.photo_url ? (
                        <img src={item.photo_url} alt={item.full_name} />
                      ) : (
                        item.full_name?.charAt(0)
                      )}
                    </div>
                    <div>
                      <strong>{item.full_name}</strong>
                      <span>{item.email || "email не указан"}</span>
                    </div>
                  </div>
                </td>
                <td>{item.birth_date}</td>
                <td>{item.gender}</td>
                <td>{item.phone}</td>
                <td>{item.doctor || "—"}</td>
                <td>
                  <span className={`status ${item.status === "Активный" ? "active" : "inactive"}`}>
                    {item.status}
                  </span>
                </td>
                <td>
                  <div className="actions">
                    <button className="edit-btn" onClick={() => openEditModal(item)}>
                      <FiEdit2 />
                    </button>
                    <button className="delete-btn" onClick={() => deletePatient(item.id)}>
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {showModal && (
        <div className="modal-overlay">
          <div className="patient-modal wide-modal">
            <h2>{editingId ? "Редактировать пациента" : "Новый пациент"}</h2>

            <div className="form-grid">
              <input
                placeholder="ФИО"
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              />

              <input
                type="date"
                value={form.birth_date}
                onChange={(e) => setForm({ ...form, birth_date: e.target.value })}
              />

              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
              >
                <option value="">Выберите пол</option>
                <option value="Мужской">Мужской</option>
                <option value="Женский">Женский</option>
              </select>

              <input
                placeholder="Телефон"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />

              <input
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />

              <input
                placeholder="Адрес"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />

              <input
                placeholder="Лечащий врач"
                value={form.doctor}
                onChange={(e) => setForm({ ...form, doctor: e.target.value })}
              />

              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="Активный">Активный</option>
                <option value="Неактивный">Неактивный</option>
              </select>

              <input
                placeholder="Ссылка на фото пациента"
                value={form.photo_url}
                onChange={(e) => setForm({ ...form, photo_url: e.target.value })}
              />
            </div>

            <textarea
              placeholder="Диагноз"
              value={form.diagnosis}
              onChange={(e) => setForm({ ...form, diagnosis: e.target.value })}
            />

            <button onClick={savePatient}>
              {editingId ? "Сохранить изменения" : "Добавить пациента"}
            </button>

            <button className="close-btn" onClick={() => setShowModal(false)}>
              Отмена
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
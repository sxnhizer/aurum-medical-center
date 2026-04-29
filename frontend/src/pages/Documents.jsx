import { useEffect, useState } from "react";
import axios from "axios";
import { FiUpload, FiFileText, FiFolder, FiCheckCircle } from "react-icons/fi";

const API = "http://127.0.0.1:8000";

export default function Documents() {
  const [patients, setPatients] = useState([]);
  const [patientId, setPatientId] = useState("");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const loadPatients = async () => {
    const res = await axios.get(`${API}/patients`);
    setPatients(res.data);
  };

  useEffect(() => {
    loadPatients();
  }, []);

  const uploadDocument = async () => {
    if (!patientId || !file) {
      setMessage("Выберите пациента и PDF-файл");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    await axios.post(`${API}/patients/${patientId}/documents`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    setMessage("Документ успешно загружен");
    setFile(null);
  };

  return (
    <div className="page">
      <div className="top-line">
        <div>
          <h1>Документы пациентов</h1>
          <p className="page-subtitle">
            Загрузка, хранение и учет PDF-документов пациентов клиники.
          </p>
        </div>
      </div>

      <div className="doc-stats">
        <div className="doc-stat-card">
          <FiFolder />
          <div>
            <strong>{patients.length}</strong>
            <span>Пациентов в системе</span>
          </div>
        </div>

        <div className="doc-stat-card">
          <FiFileText />
          <div>
            <strong>PDF</strong>
            <span>Формат документов</span>
          </div>
        </div>

        <div className="doc-stat-card">
          <FiCheckCircle />
          <div>
            <strong>Secure</strong>
            <span>Локальное хранение</span>
          </div>
        </div>
      </div>

      <div className="documents-layout">
        <div className="documents-card pro-doc-card">
          <div className="doc-icon">
            <FiUpload />
          </div>

          <h2>Загрузить документ</h2>
          <p>Выберите пациента и прикрепите медицинский PDF-файл.</p>

          <select value={patientId} onChange={(e) => setPatientId(e.target.value)}>
            <option value="">Выберите пациента</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.full_name}
              </option>
            ))}
          </select>

          <label className="file-drop">
            <FiFileText />
            <span>{file ? file.name : "Выберите PDF-файл"}</span>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </label>

          <button onClick={uploadDocument}>
            <FiUpload /> Загрузить PDF
          </button>

          {message && <div className="success-message">{message}</div>}
        </div>

        <div className="documents-list">
          <h2>Пациенты для документов</h2>

          {patients.map((p) => (
            <div className="doc-patient-row" key={p.id}>
              <div className="avatar">{p.full_name?.charAt(0)}</div>
              <div>
                <strong>{p.full_name}</strong>
                <span>{p.email || "email не указан"}</span>
              </div>
              <FiFileText />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
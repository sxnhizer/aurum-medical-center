import { useEffect, useState } from "react";
import axios from "axios";
import { FiUsers, FiUserCheck, FiUserX, FiActivity } from "react-icons/fi";

const API = "http://127.0.0.1:8000";

export default function Stats() {
  const [stats, setStats] = useState(null);

  const loadStats = async () => {
    const res = await axios.get(`${API}/stats`);
    setStats(res.data);
  };

  useEffect(() => {
    loadStats();
  }, []);

  if (!stats) {
    return <div className="page">Загрузка статистики...</div>;
  }

  const activePercent =
    stats.total_patients > 0
      ? Math.round((stats.active_patients / stats.total_patients) * 100)
      : 0;

  const inactivePercent =
    stats.total_patients > 0
      ? Math.round((stats.inactive_patients / stats.total_patients) * 100)
      : 0;

  const malePercent =
    stats.total_patients > 0
      ? Math.round((stats.male_patients / stats.total_patients) * 100)
      : 0;

  const femalePercent =
    stats.total_patients > 0
      ? Math.round((stats.female_patients / stats.total_patients) * 100)
      : 0;

  return (
    <div className="page">
      <h1>Статистика клиники</h1>
      <p className="page-subtitle">
        Общая аналитика по пациентам, активности и структуре базы данных.
      </p>

      <div className="stats-grid">
        <div className="stat-card">
          <FiUsers />
          <span>Всего пациентов</span>
          <strong>{stats.total_patients}</strong>
        </div>

        <div className="stat-card">
          <FiUserCheck />
          <span>Активные</span>
          <strong>{stats.active_patients}</strong>
        </div>

        <div className="stat-card">
          <FiUserX />
          <span>Неактивные</span>
          <strong>{stats.inactive_patients}</strong>
        </div>

        <div className="stat-card">
          <FiActivity />
          <span>Активность базы</span>
          <strong>{activePercent}%</strong>
        </div>
      </div>

      <div className="analytics-layout">
        <div className="analytics-card">
          <h2>Соотношение пациентов</h2>

          <div className="bar-row">
            <div>
              <strong>Активные</strong>
              <span>{stats.active_patients} пациентов</span>
            </div>

            <div className="bar">
              <div
                className="bar-fill active-bar"
                style={{ width: `${activePercent}%` }}
              />
            </div>
          </div>

          <div className="bar-row">
            <div>
              <strong>Неактивные</strong>
              <span>{stats.inactive_patients} пациентов</span>
            </div>

            <div className="bar">
              <div
                className="bar-fill inactive-bar"
                style={{ width: `${inactivePercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="analytics-card">
          <h2>Пол пациентов</h2>

          <div className="gender-box">
            <div>
              <span>Мужчины</span>
              <strong>{stats.male_patients}</strong>
            </div>

            <div>
              <span>Женщины</span>
              <strong>{stats.female_patients}</strong>
            </div>
          </div>

          <div className="gender-chart-wrap">
            <div className="gender-bar">
              <div
                className="male-fill"
                style={{ width: `${malePercent}%` }}
              >
                {malePercent}%
              </div>

              <div
                className="female-fill"
                style={{ width: `${femalePercent}%` }}
              >
                {femalePercent}%
              </div>
            </div>

            <div className="gender-labels">
              <span>Мужчины: {stats.male_patients}</span>
              <span>Женщины: {stats.female_patients}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import { Link } from "react-router-dom";
import { FiUsers, FiFileText, FiBarChart2, FiShield, FiDatabase, FiActivity } from "react-icons/fi";

export default function Home() {
  return (
    <div className="home-page">
      <section className="premium-hero">
        <div>
          <p className="eyebrow">PRIVATE MEDICAL CRM</p>
          <h1>Aurum Medical Center</h1>
          <p className="hero-text">
            Административная система для ведения реестра пациентов, хранения PDF-документов,
            контроля статусов и просмотра статистики клиники.
          </p>

          <div className="hero-actions">
            <Link to="/patients" className="hero-btn">
              Открыть реестр пациентов
            </Link>

            <Link to="/stats" className="hero-btn ghost-btn">
              Смотреть статистику
            </Link>
          </div>
        </div>

        <div className="hero-card">
          <FiShield />
          <h3>Панель администратора</h3>
          <p>React + FastAPI + PostgreSQL</p>
        </div>
      </section>

      <div className="home-cards">
        <Link to="/patients" className="home-card">
          <FiUsers />
          <h3>Пациенты</h3>
          <p>Добавление, поиск, редактирование и удаление пациентов.</p>
        </Link>

        <Link to="/documents" className="home-card">
          <FiFileText />
          <h3>Документы</h3>
          <p>Загрузка медицинских PDF-файлов к выбранному пациенту.</p>
        </Link>

        <Link to="/stats" className="home-card">
          <FiBarChart2 />
          <h3>Статистика</h3>
          <p>Аналитика по пациентам, активности и полу пациентов.</p>
        </Link>
      </div>

      <div className="tech-row">
        <div>
          <FiDatabase />
          <span>PostgreSQL база данных</span>
        </div>

        <div>
          <FiActivity />
          <span>FastAPI backend</span>
        </div>

        <div>
          <FiShield />
          <span>Защищённый вход администратора</span>
        </div>
      </div>
    </div>
  );
}
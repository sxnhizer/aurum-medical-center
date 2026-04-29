import { Link, useNavigate } from "react-router-dom";
import {
  FiHome,
  FiUsers,
  FiFileText,
  FiBarChart2,
  FiLogIn,
  FiLogOut,
  FiLock
} from "react-icons/fi";

export default function Sidebar() {
  const navigate = useNavigate();

  const admin = JSON.parse(localStorage.getItem("admin"));

  const isAuth = !!admin;

  const goLogin = () => {
    navigate("/login");
  };

  const logout = () => {
    localStorage.removeItem("admin");
    navigate("/login");
  };

  return (
    <div className="sidebar">

      <div className="logo-box">
        <div className="logo-icon">A</div>
        <div>
          <h2>Aurum</h2>
          <p>Medical Center</p>
        </div>
      </div>

      <nav className="menu">

        <Link to="/" className="menu-item">
          <FiHome /> Главная
        </Link>

        {isAuth ? (
          <>
            <Link to="/patients" className="menu-item">
              <FiUsers /> Реестр пациентов
            </Link>

            <Link to="/documents" className="menu-item">
              <FiFileText /> Документы
            </Link>

            <Link to="/stats" className="menu-item">
              <FiBarChart2 /> Статистика
            </Link>
          </>
        ) : (
          <>
            <div className="menu-item locked" onClick={goLogin}>
              <FiUsers /> Реестр пациентов <FiLock className="lock-icon" />
            </div>

            <div className="menu-item locked" onClick={goLogin}>
              <FiFileText /> Документы <FiLock className="lock-icon" />
            </div>

            <div className="menu-item locked" onClick={goLogin}>
              <FiBarChart2 /> Статистика <FiLock className="lock-icon" />
            </div>
          </>
        )}

      </nav>

      <div className="sidebar-bottom">
        {isAuth ? (
          <>
            <p>Вы вошли как</p>
            <strong>{admin.full_name}</strong>

            <button onClick={logout}>
              <FiLogOut /> Выйти
            </button>
          </>
        ) : (
          <button onClick={goLogin}>
            <FiLogIn /> Войти
          </button>
        )}
      </div>

    </div>
  );
}
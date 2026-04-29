import { useState } from "react";
import { Link } from "react-router-dom";
import { FiX, FiPhone, FiUser, FiMail } from "react-icons/fi";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Восстановление доступа</h1>
        <p>
          Введите почту администратора. Если доступ не восстановлен, обратитесь
          к системному администратору.
        </p>

        <input
          type="email"
          placeholder="Введите email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="button" onClick={() => setShowModal(true)}>
          Отправить инструкцию
        </button>

        <Link to="/login" className="forgot-link">
          Вернуться ко входу
        </Link>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="support-modal">
            <button className="modal-close" onClick={() => setShowModal(false)}>
              <FiX />
            </button>

            <h2>Восстановление доступа</h2>
            <p>
              Для восстановления пароля свяжитесь с системным администратором.
            </p>

            <div className="support-row">
              <FiUser />
              <span>Зупаров Далер Куанышбекович</span>
            </div>

            <div className="support-row">
              <FiPhone />
              <span>+7 (706)-606-52-41</span>
            </div>

            <div className="support-row">
              <FiMail />
              <span>{email || "daler0804@gmail.com"}</span>
            </div>

            <button className="support-btn" onClick={() => setShowModal(false)}>
              Понятно
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
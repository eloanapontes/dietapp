import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ErrorBoundary from "../components/ErrorBoundary";
import DietHistory from "./DietHistory";
import NewDiet from "./NewDiet";
import Profile from "./Profile";
import "./Options.css";

const Options: React.FC = () => {
  const [sideComponent, setSideComponent] = useState<
    "new" | "historic" | "profile" | null
  >(null);
  const [minimized, setMinimized] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
    }
  }, [navigate]);

  const openSideComponent = (component: "new" | "historic" | "profile") => {
    setSideComponent(component);
    setMinimized(true);
  };

  const handleBackToMenu = () => {
    setSideComponent(null);
    setMinimized(false);
  };
  const handleLogout = () => {
  localStorage.removeItem("@app:token");
  localStorage.removeItem("@app:user");
  window.location.href = "/";
};
<div className="user-profile">
  <div className="profile-image"></div>
  <button className="profile-link" onClick={() => navigate('/profile')}>
    Perfil
  </button>

  {/* BOTÃO DE SAIR */}
  <button className="logout-sidebar-button" onClick={handleLogout}>
    Sair
  </button>
</div>
  const renderSideComponent = () => {
    switch (sideComponent) {
      case "new":
        return (
          <ErrorBoundary>
            <NewDiet />
          </ErrorBoundary>
        );
      case "historic":
        return (
          <ErrorBoundary>
            <DietHistory />
          </ErrorBoundary>
        );
      case "profile":
        return (
          <ErrorBoundary>
            <Profile />
          </ErrorBoundary>
        );
      default:
        return null;
    }
  };

  return (
    <div className="options-lateral-container">
      <div className={`options-box-row ${minimized ? "minimize" : ""}`}>
        <div className="profile-area">
          <div className="user-avatar">
            <svg width="80" height="80" viewBox="0 0 80 80">
              <circle cx="40" cy="30" r="20" fill="#c20a6f" />
              <circle cx="40" cy="80" r="35" fill="#c20a6f" />
            </svg>
          </div>
          <button
            className="profile-button"
            onClick={() => openSideComponent("profile")}
          >
            Perfil
          </button>
        </div>

        <div className="options-area">
          <h2 className="options-title">Sistema de Dietas</h2>
          <div className="button-container">
            <button
              className="option-button"
              onClick={() => openSideComponent("new")}
            >
              Simular Nova Dieta
            </button>
            <button
              className="option-button"
              onClick={() => openSideComponent("historic")}
            >
              Historico de Dietas
            </button>
          </div>
        </div>
      </div>

      {sideComponent && (
        <div className="side-content">
          <button className="back-button" onClick={handleBackToMenu}>
            Voltar ao Menu
          </button>
          {renderSideComponent()}
        </div>
      )}
    </div>
  );
};

export default Options;

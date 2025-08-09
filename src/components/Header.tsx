import React from "react";
import { MdSettings } from "react-icons/md";

interface HeaderProps {
  title: string;
  showBackButton?: boolean;
  showSettingsButton?: boolean;
  onBack?: () => void;
  onSettings?: () => void;
  customActions?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  showBackButton = false,
  showSettingsButton = false,
  onBack,
  onSettings,
  customActions,
}) => {
  return (
    <header className="page-header">
      <div className="header-left">
        {showBackButton && (
          <button className="btn btn-icon" onClick={onBack}>
            ←
          </button>
        )}
        <h1 className="header-title">{title}</h1>
      </div>

      <div className="header-right">
        {customActions}
        {showSettingsButton && (
          <button className="btn btn-icon" onClick={onSettings}>
            {React.createElement(MdSettings as any)}
          </button>
        )}
      </div>
    </header>
  );
};

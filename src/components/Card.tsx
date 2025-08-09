import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
  padding?: "small" | "medium" | "large";
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  onClick,
  hoverable = false,
  padding = "medium",
}) => {
  const baseClasses = "card";
  const paddingClasses = {
    small: "card-padding-small",
    medium: "card-padding-medium",
    large: "card-padding-large",
  };
  const hoverClass = hoverable ? "card-hoverable" : "";
  const clickableClass = onClick ? "card-clickable" : "";

  const cardClasses = [
    baseClasses,
    paddingClasses[padding],
    hoverClass,
    clickableClass,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cardClasses} onClick={onClick}>
      {children}
    </div>
  );
};

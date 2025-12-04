// src/components/common/shared/Breadcrumb.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";

const Breadcrumb = ({
  variant = "hero",      // hero | products
  divider = ">",
  align = "left",
  className = "",
}) => {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);

  const breadcrumbItems = [
    { label: "Home", path: "/" },
    ...segments.map((segment, index) => ({
      label: segment.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
      path: "/" + segments.slice(0, index + 1).join("/"),
      active: index === segments.length - 1
    }))
  ];

  // STYLES BASED ON VARIANT
  const isHero = variant === "hero";
  const textColor = isHero ? "rgba(255,255,255,0.85)" : "#444";
  const activeColor = isHero ? "#fff" : "#e6a600";

  return (
    <nav aria-label="breadcrumb" className={`breadcrumb-wrapper ${className}`}>
      <ol
        className="breadcrumb m-0 p-0"
        style={{
          "--bs-breadcrumb-divider": `"${divider}"`,
          display: "flex",
          justifyContent: align === "center" ? "center" : "flex-start",
          flexWrap: "wrap",
        }}
      >
        {breadcrumbItems.map((item, index) => (
          <li
            key={item.path}
            className={`breadcrumb-item ${
              item.active ? "fw-semibold" : ""
            }`}
            style={{
              color: item.active ? activeColor : textColor,
              opacity: item.active ? 1 : 0.85,
            }}
          >
            {item.active ? (
              item.label
            ) : (
              <Link
                to={item.path}
                className="text-decoration-none"
                style={{ color: textColor }}
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;

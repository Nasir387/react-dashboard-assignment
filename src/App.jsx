
import { useEffect, useState } from "react";

import {
  ShieldCheck,
  Search,
  Bell,
  Settings,
  ChevronDown,
  Plus,
  X,
  LayoutDashboard,
  Cloud,
  Shield,
  Box,
  Check,
  MoreVertical,
  User,
  LogOut,
  SlidersHorizontal,
  CheckCheck,
  Tag,
  FileText,
  AlertCircle,
} from "lucide-react";

import { initialDashboard, widgetCatalog } from "./data";
import "./App.css";

// Load dashboard from localStorage
function loadDashboard() {
  try {
    const saved = localStorage.getItem("dashboard");
    return saved ? JSON.parse(saved) : initialDashboard;
  } catch {
    return initialDashboard;
  }
}

// Navbar Component
function Navbar({ onOpenPanel, search, setSearch }) {
  const [activeMenu, setActiveMenu] = useState("");

  const toggleMenu = (menu) => {
    setActiveMenu((previous) =>
      previous === menu ? "" : menu
    );
  };

  return (
    <header className="navbar">

      <div className="logo">
        <div className="logo-icon">
          <ShieldCheck size={25} />
        </div>
        <h2>SecureCloud</h2>
      </div>

      <div className="nav-search">
        <Search size={19} />

        <input
          placeholder="Search anything..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <button
            className="clear-search"
            onClick={() => setSearch("")}
            aria-label="Clear search"
          >
            <X size={15} />
          </button>
        )}
      </div>

      <div className="nav-actions">

        <div className="nav-menu-wrapper">

          <button
            className="nav-icon-btn notification-btn"
            onClick={() => toggleMenu("notifications")}
            aria-label="Notifications"
          >
            <Bell size={20} />
            <span className="notification-count">3</span>
          </button>

          {activeMenu === "notifications" && (
            <div className="dropdown-panel notification-panel">

              <div className="dropdown-heading">
                <strong>Notifications</strong>
                <span>3 new</span>
              </div>

              <div className="notification-item">
                <AlertCircle size={19} color="#ef4444" />
                <div>
                  <strong>Security alert</strong>
                  <p>New vulnerabilities detected.</p>
                </div>
              </div>

              <div className="notification-item">
                <ShieldCheck size={19} color="#10b981" />
                <div>
                  <strong>Cloud scan completed</strong>
                  <p>Your latest scan is completed.</p>
                </div>
              </div>

              <div className="notification-item">
                <CheckCheck size={19} color="#6366f1" />
                <div>
                  <strong>Dashboard updated</strong>
                  <p>Your dashboard is ready.</p>
                </div>
              </div>

            </div>
          )}

        </div>

        <div className="nav-menu-wrapper">

          <button
            className="nav-icon-btn"
            onClick={() => toggleMenu("settings")}
            aria-label="Settings"
          >
            <Settings size={20} />
          </button>

          {activeMenu === "settings" && (
            <div className="dropdown-panel settings-panel">

              <strong>Quick Settings</strong>

              <button onClick={() => onOpenPanel("settings")}>
                <SlidersHorizontal size={17} />
                Dashboard Preferences
              </button>

              <button onClick={() => onOpenPanel("settings")}>
                <Bell size={17} />
                Notification Preferences
              </button>

            </div>
          )}

        </div>

        <div className="nav-menu-wrapper">

          <button
            className="profile-btn"
            onClick={() => toggleMenu("profile")}
            aria-label="Profile menu"
          >
            S
          </button>

          <button
            className="profile-arrow"
            onClick={() => toggleMenu("profile")}
            aria-label="Open profile menu"
          >
            <ChevronDown size={17} />
          </button>

          {activeMenu === "profile" && (
            <div className="dropdown-panel profile-panel">

              <div className="profile-info">
                <div className="profile-avatar">S</div>

                <div>
                  <strong>SecureCloud User</strong>
                  <p>Administrator</p>
                </div>
              </div>

              <button onClick={() => onOpenPanel("profile")}>
                <User size={17} />
                My Profile
              </button>

              <button onClick={() => onOpenPanel("settings")}>
                <Settings size={17} />
                Settings
              </button>

              <button onClick={() => onOpenPanel("logout")}>
                <LogOut size={17} />
                Sign Out
              </button>

            </div>
          )}

        </div>

      </div>
    </header>
  );
}

// Donut Chart Component
function DonutChart({ widget }) {
  const percentage =
    widget.total > 0
      ? Math.min((widget.value / widget.total) * 100, 100)
      : 0;

  return (
    <div
      className="donut-chart"
      style={{
        background: `conic-gradient(
          ${widget.color} ${percentage}%,
          #e8ebf2 ${percentage}% 100%
        )`,
      }}
    >
      <div className="donut-inner">
        <strong>{widget.value}</strong>
      </div>
    </div>
  );
}

// Bar Chart Component
function BarChart({ widget }) {
  return (
    <div className="bar-chart">

      {widget.values.map((value, index) => (
        <div className="bar-column" key={`${widget.id}-${index}`}>

          <div className="bar-value">
            {value}%
          </div>

          <div
            className={`bar bar-${index}`}
            style={{ height: `${value * 0.85}px` }}
          />

          <span>{widget.labels[index]}</span>

        </div>
      ))}

    </div>
  );
}

// Widget Card Component
function WidgetCard({ widget, onRemove }) {
  return (
    <div className="widget-card">

      <div className="widget-header">

        <div className="widget-title">

          {widget.type === "donut" && (
            <span className="widget-icon purple">
              <Cloud size={18} />
            </span>
          )}

          {widget.type === "bar" && (
            <span className="widget-icon orange">
              <Box size={18} />
            </span>
          )}

          {widget.type === "empty" && (
            <span className="widget-icon blue">
              <Shield size={18} />
            </span>
          )}

          <h4>{widget.name}</h4>

        </div>

        <button
          className="remove-btn"
          onClick={() => onRemove(widget.id)}
          title="Remove widget"
          aria-label={`Remove ${widget.name}`}
        >
          <X size={18} />
        </button>

      </div>

      <div className="widget-content">

        {widget.type === "donut" && (
          <>
            <DonutChart widget={widget} />

            <div className="chart-divider" />

            <p>{widget.text}</p>
          </>
        )}

        {widget.type === "bar" && (
          <>
            <div className="bar-description">
              <strong>{widget.text.split(" ")[0]}</strong>

              <span>
                {widget.text.split(" ").slice(1).join(" ")}
              </span>
            </div>

            <BarChart widget={widget} />
          </>
        )}

        {widget.type === "empty" && (
          <div className="empty-chart">

            <div className="empty-icon">
              <LayoutDashboard size={32} />
            </div>

            <p>{widget.text}</p>

          </div>
        )}

      </div>

    </div>
  );
}

// Add Widget Drawer Component
function AddWidgetDrawer({
  isOpen,
  onClose,
  dashboard,
  onConfirm,
}) {
  const [selectedCategory, setSelectedCategory] =
    useState("cspm");

  const [draftWidgets, setDraftWidgets] = useState([]);

  const [customName, setCustomName] = useState("");
  const [customText, setCustomText] = useState("");

  const [customWidgets, setCustomWidgets] = useState([]);

  // Load existing widgets when drawer opens
  useEffect(() => {
    if (isOpen) {
      setDraftWidgets(
        dashboard.flatMap((category) =>
          category.widgets.map((widget) => widget.id)
        )
      );

      const existingCustomWidgets = dashboard.flatMap(
        (category) =>
          category.widgets
            .filter(
              (widget) =>
                !widgetCatalog.some(
                  (item) => item.id === widget.id
                )
            )
            .map((widget) => ({
              ...widget,
              category: category.id,
            }))
      );

      setCustomWidgets(existingCustomWidgets);

      setSelectedCategory("cspm");
      setCustomName("");
      setCustomText("");
    }
  }, [isOpen, dashboard]);

  if (!isOpen) return null;

  const categories = [
    {
      id: "cspm",
      name: "CSPM",
      icon: Cloud,
    },
    {
      id: "cwpp",
      name: "CWPP",
      icon: Shield,
    },
    {
      id: "registry",
      name: "Registry",
      icon: Box,
    },
  ];

  const availableWidgets = widgetCatalog.filter(
    (widget) => widget.category === selectedCategory
  );

  // Select or unselect widgets
  const toggleWidget = (widgetId) => {
    setDraftWidgets((previous) =>
      previous.includes(widgetId)
        ? previous.filter((id) => id !== widgetId)
        : [...previous, widgetId]
    );
  };

  // Create custom widget
  const addCustomWidget = () => {
    if (!customName.trim() || !customText.trim()) {
      alert("Please enter both widget name and description.");
      return;
    }

    const newWidget = {
      id: crypto.randomUUID(),
      name: customName.trim(),
      text: customText.trim(),
      type: "empty",
      category: selectedCategory,
    };

    setCustomWidgets((previous) => [
      ...previous,
      newWidget,
    ]);

    setDraftWidgets((previous) => [
      ...previous,
      newWidget.id,
    ]);

    setCustomName("");
    setCustomText("");
  };

  // Save selected and custom widgets
  const handleConfirm = () => {
    const allWidgets = [
      ...widgetCatalog,
      ...customWidgets,
    ];

    const updatedDashboard = dashboard.map((category) => ({
      ...category,

      widgets: allWidgets.filter(
        (widget) =>
          widget.category === category.id &&
          draftWidgets.includes(widget.id)
      ),
    }));

    onConfirm(updatedDashboard);
  };

  return (
    <div
      className="drawer-overlay"
      onClick={onClose}
    >

      <aside
        className="widget-drawer"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="drawer-header">

          <div>
            <Plus size={23} />
            <h3>Add Widget</h3>
          </div>

          <button
            onClick={onClose}
            aria-label="Close drawer"
          >
            <X size={22} />
          </button>

        </div>

        <div className="drawer-body">

          <p className="drawer-description">
            Personalize your dashboard by adding widgets.
          </p>

          <div className="category-tabs">

            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  key={category.id}
                  className={
                    selectedCategory === category.id
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setSelectedCategory(category.id)
                  }
                >
                  <Icon size={16} />
                  {category.name}
                </button>
              );
            })}

          </div>

          <h4 className="drawer-section-title">
            Available Widgets
          </h4>

          <div className="available-widgets">

            {availableWidgets.map((widget) => {
              const isSelected =
                draftWidgets.includes(widget.id);

              return (
                <label
                  className="widget-option"
                  key={widget.id}
                >

                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleWidget(widget.id)}
                  />

                  <span className="option-icon">
                    {widget.type === "donut" ? (
                      <Cloud size={20} />
                    ) : widget.type === "bar" ? (
                      <Box size={20} />
                    ) : (
                      <Shield size={20} />
                    )}
                  </span>

                  <span className="option-details">
                    <strong>{widget.name}</strong>
                    <small>{widget.text}</small>
                  </span>

                </label>
              );
            })}

            {availableWidgets.length === 0 && (
              <p className="no-options">
                No widgets available in this category.
              </p>
            )}

          </div>

          <div className="custom-widget-form">

            <h4>
              <span>✨</span>
              Create Custom Widget
            </h4>

            <div className="custom-input">

              <Tag size={17} />

              <input
                placeholder="Enter widget name"
                value={customName}
                onChange={(e) =>
                  setCustomName(e.target.value)
                }
              />

            </div>

            <div className="custom-input textarea-input">

              <FileText size={17} />

              <textarea
                placeholder="Enter widget text..."
                value={customText}
                onChange={(e) =>
                  setCustomText(e.target.value)
                }
              />

            </div>

            <button
              className="custom-add-btn"
              onClick={addCustomWidget}
            >
              <Plus size={17} />
              Add Custom Widget
            </button>

          </div>

        </div>

        <div className="drawer-footer">

          <button
            className="cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="confirm-btn"
            onClick={handleConfirm}
          >
            <Check size={17} />
            Confirm
          </button>

        </div>

      </aside>

    </div>
  );
}

// Main Application
function App() {
  const [dashboard, setDashboard] = useState(loadDashboard);

  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [activePanel, setActivePanel] = useState("");

  const [toast, setToast] = useState("");

  const [darkMode, setDarkMode] = useState(false);
  const [compactMode, setCompactMode] = useState(false);

  // Save dashboard automatically
  useEffect(() => {
    localStorage.setItem(
      "dashboard",
      JSON.stringify(dashboard)
    );
  }, [dashboard]);

  // Display success notification
  const showToast = (message) => {
    setToast(message);
  };

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => {
      setToast("");
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [toast]);

  // Remove widget
  const removeWidget = (widgetId) => {
    setDashboard((previous) =>
      previous.map((category) => ({
        ...category,

        widgets: category.widgets.filter(
          (widget) => widget.id !== widgetId
        ),
      }))
    );

    showToast("Widget removed successfully!");
  };

  // Update dashboard
  const handleConfirm = (updatedDashboard) => {
    setDashboard(updatedDashboard);

    setDrawerOpen(false);

    showToast("Dashboard updated successfully!");
  };

  // Search widgets
  const filteredDashboard = dashboard.map((category) => ({
    ...category,

    widgets: category.widgets.filter((widget) =>
      `${widget.name} ${widget.text}`
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    ),
  }));

  // Open profile and settings
  const openPanel = (panel) => {
    if (panel === "logout") {
      showToast("Demo mode: sign out is not connected.");
      setActivePanel("");
      return;
    }

    setActivePanel(panel);
  };

  return (
    <div
      className={`app ${darkMode ? "dark-mode" : ""} ${
        compactMode ? "compact-mode" : ""
      }`}
    >

      <Navbar
        search={search}
        setSearch={setSearch}
        onOpenPanel={openPanel}
      />

      <main className="dashboard">

        <div className="dashboard-header">

          <div>

            <span className="eyebrow">
              SECURITY OVERVIEW
            </span>

            <h1>
              CNAPP <span>Dashboard</span>
            </h1>

            <p>
              Monitor and manage your cloud security posture.
            </p>

          </div>

          <button
            className="add-main-btn"
            onClick={() => setDrawerOpen(true)}
          >
            <Plus size={19} />
            Add Widget
          </button>

        </div>

        {/* Dashboard Categories */}

        {filteredDashboard.map((category) => (

          <section
            className="category-section"
            key={category.id}
          >

            <div className="category-heading">

              <div
                className="category-heading-icon"
                style={{ color: category.color }}
              >
                <LayoutDashboard size={21} />
              </div>

              <h3>{category.name}</h3>

              <span className="widget-count">
                {category.widgets.length} widgets
              </span>

            </div>

            <div className="widget-grid">

              {category.widgets.map((widget) => (

                <WidgetCard
                  key={widget.id}
                  widget={widget}
                  onRemove={removeWidget}
                />

              ))}

              <button
                className="add-widget-card"
                onClick={() => setDrawerOpen(true)}
              >
                <Plus size={18} />
                Add Widget
              </button>

            </div>

          </section>

        ))}

        {/* Search Empty State */}

        {filteredDashboard.every(
          (category) => category.widgets.length === 0
        ) && (

          <div className="no-search-results">

            <Search size={32} />

            <h3>No widgets found</h3>

            <p>
              Try searching with another keyword.
            </p>

            <button onClick={() => setSearch("")}>
              Clear Search
            </button>

          </div>

        )}

      </main>

      {/* Add Widget Drawer */}

      <AddWidgetDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        dashboard={dashboard}
        onConfirm={handleConfirm}
      />

      {/* Settings and Profile Modal */}

      {activePanel && (

        <div
          className="small-modal-overlay"
          onClick={() => setActivePanel("")}
        >

          <div
            className="small-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="small-modal-header">

              <h3>
                {activePanel === "settings"
                  ? "Dashboard Settings"
                  : "My Profile"}
              </h3>

              <button
                onClick={() => setActivePanel("")}
              >
                <X size={20} />
              </button>

            </div>

            {activePanel === "settings" ? (

              <div className="settings-content">

                <label>

                  <span>
                    <strong>Dark Mode</strong>
                    <small>
                      Change dashboard appearance
                    </small>
                  </span>

                  <input
                    type="checkbox"
                    checked={darkMode}
                    onChange={(e) =>
                      setDarkMode(e.target.checked)
                    }
                  />

                </label>

                <label>

                  <span>
                    <strong>Compact Layout</strong>
                    <small>
                      Reduce widget card spacing
                    </small>
                  </span>

                  <input
                    type="checkbox"
                    checked={compactMode}
                    onChange={(e) =>
                      setCompactMode(e.target.checked)
                    }
                  />

                </label>

              </div>

            ) : (

              <div className="profile-content">

                <div className="profile-avatar large">
                  S
                </div>

                <h3>SecureCloud User</h3>

                <p>Administrator</p>

                <p>Dashboard demo account</p>

              </div>

            )}

            <button
              className="confirm-btn modal-done"
              onClick={() => setActivePanel("")}
            >
              Done
            </button>

          </div>

        </div>

      )}

      {/* Toast Notification */}

      {toast && (

        <div className="toast-message">

          <CheckCheck size={20} />

          {toast}

          <button onClick={() => setToast("")}>
            <X size={17} />
          </button>

        </div>

      )}

    </div>
  );
}

export default App;

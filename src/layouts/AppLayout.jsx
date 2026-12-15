import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiActivity,
  FiArrowDown,
  FiBell,
  FiBriefcase,
  FiCalendar,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiCommand,
  FiDownload,
  FiFilter,
  FiGrid,
  FiHelpCircle,
  FiHome,
  FiMail,
  FiMoreHorizontal,
  FiPlus,
  FiSearch,
  FiSettings,
  FiSliders,
  FiMoon,
  FiSun,
  FiUsers,
  FiX,
} from "react-icons/fi";
import EmployeeRow from "../components/EmployeeRow.jsx";
import MetricCard from "../components/MetricCard.jsx";
import WorkspacePage from "../components/WorkspacePage.jsx";

const localPeople = [
  [
    "Olivia Rhye",
    "olivia@acme.com",
    "Product Designer",
    "Design",
    "Remote",
    "Active",
  ],
  [
    "Phoenix Baker",
    "phoenix@acme.com",
    "Engineering Manager",
    "Engineering",
    "New York",
    "Active",
  ],
  [
    "Lana Steiner",
    "lana@acme.com",
    "Frontend Developer",
    "Engineering",
    "Remote",
    "Active",
  ],
  [
    "Demi Wilkinson",
    "demi@acme.com",
    "Product Manager",
    "Product",
    "London",
    "Active",
  ],
  [
    "Candice Wu",
    "candice@acme.com",
    "UX Researcher",
    "Design",
    "San Francisco",
    "On leave",
  ],
  [
    "Natali Craig",
    "natali@acme.com",
    "Backend Developer",
    "Engineering",
    "Remote",
    "Active",
  ],
  [
    "Drew Cano",
    "drew@acme.com",
    "People Operations",
    "People",
    "New York",
    "Active",
  ],
  [
    "Orlando Diggs",
    "orlando@acme.com",
    "Growth Marketing",
    "Marketing",
    "London",
    "Active",
  ],
  [
    "Andi Lane",
    "andi@acme.com",
    "Customer Success",
    "Operations",
    "Remote",
    "Active",
  ],
  [
    "Kate Morrison",
    "kate@acme.com",
    "Finance Lead",
    "Finance",
    "San Francisco",
    "Active",
  ],
  [
    "Jude Flannery",
    "jude@acme.com",
    "Visual Designer",
    "Design",
    "New York",
    "On leave",
  ],
  [
    "Sienna Blake",
    "sienna@acme.com",
    "Data Analyst",
    "Engineering",
    "Remote",
    "Active",
  ],
  [
    "Alec Whitten",
    "alec@acme.com",
    "Sales Executive",
    "Sales",
    "London",
    "Active",
  ],
  [
    "Stella Young",
    "stella@acme.com",
    "HR Generalist",
    "People",
    "New York",
    "Active",
  ],
  [
    "Nina Patel",
    "nina@acme.com",
    "Product Designer",
    "Design",
    "Remote",
    "Active",
  ],
  [
    "Samir Khan",
    "samir@acme.com",
    "QA Engineer",
    "Engineering",
    "San Francisco",
    "Active",
  ],
  [
    "Maya Chen",
    "maya@acme.com",
    "Content Strategist",
    "Marketing",
    "London",
    "Active",
  ],
  [
    "Ethan Brooks",
    "ethan@acme.com",
    "Operations Lead",
    "Operations",
    "New York",
    "Active",
  ],
  [
    "Amara Okafor",
    "amara@acme.com",
    "Account Executive",
    "Sales",
    "Remote",
    "Active",
  ],
  [
    "Theo Martin",
    "theo@acme.com",
    "Financial Analyst",
    "Finance",
    "London",
    "Active",
  ],
  [
    "Iris Park",
    "iris@acme.com",
    "Product Manager",
    "Product",
    "San Francisco",
    "Active",
  ],
  [
    "Leo Garcia",
    "leo@acme.com",
    "Software Engineer",
    "Engineering",
    "Remote",
    "Active",
  ],
  ["Zara Ali", "zara@acme.com", "People Partner", "People", "London", "Active"],
  [
    "Finn Cooper",
    "finn@acme.com",
    "Brand Designer",
    "Design",
    "New York",
    "Active",
  ],
  [
    "Mila Santos",
    "mila@acme.com",
    "Marketing Manager",
    "Marketing",
    "Remote",
    "Active",
  ],
  [
    "Arjun Mehta",
    "arjun@acme.com",
    "Data Engineer",
    "Engineering",
    "San Francisco",
    "Active",
  ],
  [
    "Grace Kim",
    "grace@acme.com",
    "Customer Success",
    "Operations",
    "London",
    "On leave",
  ],
  [
    "Jack Turner",
    "jack@acme.com",
    "Sales Manager",
    "Sales",
    "New York",
    "Active",
  ],
  [
    "Eva Laurent",
    "eva@acme.com",
    "Product Designer",
    "Design",
    "Remote",
    "Active",
  ],
  [
    "Noah Wilson",
    "noah@acme.com",
    "Engineering Lead",
    "Engineering",
    "London",
    "Active",
  ],
  [
    "Ruby James",
    "ruby@acme.com",
    "Recruiter",
    "People",
    "San Francisco",
    "Active",
  ],
  [
    "Kai Nakamura",
    "kai@acme.com",
    "Product Designer",
    "Design",
    "New York",
    "Active",
  ],
  ["Ava Thompson", "ava@acme.com", "Accountant", "Finance", "Remote", "Active"],
  [
    "Miles Davis",
    "miles@acme.com",
    "Growth Associate",
    "Marketing",
    "London",
    "Active",
  ],
  [
    "Lily Zhang",
    "lily@acme.com",
    "Project Manager",
    "Operations",
    "San Francisco",
    "Active",
  ],
  [
    "Omar Hassan",
    "omar@acme.com",
    "Software Engineer",
    "Engineering",
    "New York",
    "Active",
  ],
  [
    "Chloe Bennett",
    "chloe@acme.com",
    "UX Researcher",
    "Design",
    "London",
    "Active",
  ],
  [
    "Ravi Shah",
    "ravi@acme.com",
    "Sales Executive",
    "Sales",
    "Remote",
    "Active",
  ],
  [
    "Freya Olsen",
    "freya@acme.com",
    "People Operations",
    "People",
    "New York",
    "Active",
  ],
  [
    "Ben Carter",
    "ben@acme.com",
    "Data Analyst",
    "Engineering",
    "Remote",
    "Active",
  ],
].map(([name, email, role, department, location, status], i) => ({
  id: i + 1,
  name,
  email,
  role,
  department,
  location,
  status,
  joined: `${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"][i % 10]} ${String(4 + (i % 24)).padStart(2, "0")}, 202${(i % 4) + 2}`,
  phone: `+1 (415) 555-${String(1024 + i * 31).slice(-4)}`,
  bio: `${name.split(" ")[0]} is a valued member of our ${department} team, bringing creativity and care to everything they do.`,
  avatar: `https://randomuser.me/api/portraits/${i % 2 ? "women" : "men"}/${10 + i}.jpg`,
  color: ["#e4e7fb", "#f8e4dc", "#dcece8", "#f5ebd6", "#efe2f4"][i % 5],
}));
const departments = [
  "All departments",
  "Engineering",
  "Design",
  "Product",
  "Marketing",
  "People",
  "Operations",
  "Finance",
  "Sales",
];
const initials = (n) =>
  n
    .split(" ")
    .map((x) => x[0])
    .join("");
const readSavedFilters = () => {
  try {
    return (
      JSON.parse(localStorage.getItem("northstar-directory-filters")) || {}
    );
  } catch {
    return {};
  }
};

function AppLayout({ activePage }) {
  const navigate = useNavigate();
  const goTo = (page) => {
    const paths = {
      Overview: "/",
      Directory: "/directory",
      Teams: "/teams",
      Projects: "/projects",
      Analytics: "/analytics",
      Settings: "/settings",
      "Help & support": "/help",
      Calendar: "/calendar",
      Design: "/teams/design",
      Engineering: "/teams/engineering",
      Marketing: "/teams/marketing",
      People: "/teams/people",
    };
    navigate(paths[page] || "/directory");
  };
  const [people, setPeople] = useState(localPeople);
  const [query, setQuery] = useState(() => readSavedFilters().query || "");
  const [department, setDepartment] = useState(
    () => readSavedFilters().department || "All departments",
  );
  const [status, setStatus] = useState(
    () => readSavedFilters().status || "All statuses",
  );
  const [selectedIds, setSelectedIds] = useState(() => {
    try {
      return (
        JSON.parse(localStorage.getItem("northstar-selected-employees")) || []
      );
    } catch {
      return [];
    }
  });
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [menu, setMenu] = useState("");
  const [theme, setTheme] = useState(
    () => localStorage.getItem("northstar-theme") || "light",
  );
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [apiState, setApiState] = useState("loading");
  const pageSize = 8;
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("northstar-theme", theme);
  }, [theme]);
  useEffect(() => {
    const filters = { query, department, status };
    try {
      localStorage.setItem(
        "northstar-directory-filters",
        JSON.stringify(filters),
      );
    } catch {
      /* Storage may be unavailable in private browsing. */
    }
  }, [query, department, status]);
  useEffect(() => {
    try {
      localStorage.setItem(
        "northstar-selected-employees",
        JSON.stringify(selectedIds),
      );
    } catch {
      /* Keep selection usable without storage. */
    }
  }, [selectedIds]);
  useEffect(() => {
    let alive = true;
    fetch(
      "https://randomuser.me/api/?results=40&nat=us,gb,ca,au&inc=name,email,location,picture,phone,registered&seed=acme-directory",
    )
      .then((r) => {
        if (!r.ok) throw Error("API unavailable");
        return r.json();
      })
      .then((data) => {
        if (!alive) return;
        const rows = data.results.map((p, i) => {
          const fallback = localPeople[i];
          return {
            ...fallback,
            id: i + 1,
            name: `${p.name.first} ${p.name.last}`,
            email: p.email,
            location: p.location.city,
            avatar: p.picture.large,
            joined: new Date(p.registered.date).toLocaleDateString("en-US", {
              month: "short",
              day: "2-digit",
              year: "numeric",
            }),
            phone: p.phone,
          };
        });
        setPeople(rows);
        setApiState("live");
      })
      .catch(() => alive && setApiState("local"));
    return () => {
      alive = false;
    };
  }, []);
  const filtered = useMemo(
    () =>
      people.filter(
        (p) =>
          (department === "All departments" || p.department === department) &&
          (status === "All statuses" || p.status === status) &&
          `${p.name} ${p.email} ${p.role} ${p.department} ${p.location}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [people, department, status, query],
  );
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const shown = filtered.slice((page - 1) * pageSize, page * pageSize);
  const selectEmployee = (id) =>
    setSelectedIds((ids) =>
      ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id],
    );
  const selectVisible = () => {
    const visibleIds = shown.map((person) => person.id);
    const allSelected = visibleIds.every((id) => selectedIds.includes(id));
    setSelectedIds((ids) =>
      allSelected
        ? ids.filter((id) => !visibleIds.includes(id))
        : [...new Set([...ids, ...visibleIds])],
    );
  };
  const exportCsv = () => {
    const rows = [
      ["Name", "Email", "Role", "Department", "Location", "Status"],
      ...filtered.map((p) => [
        p.name,
        p.email,
        p.role,
        p.department,
        p.location,
        p.status,
      ]),
    ];
    const csv = rows
      .map((row) =>
        row.map((x) => `"${String(x).replaceAll('"', '""')}"`).join(","),
      )
      .join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "northstar-employee-directory.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return (
    <div className="shell">
      <aside className="sidebar">
        <a className="brand" href="#home">
          <span className="brand-mark">
            <FiCommand />
          </span>
          <span>
            northstar<span className="brand-dot">.</span>
          </span>
        </a>
        <div className="workspace-switch">
          <span className="workspace-icon">N</span>
          <span className="workspace-label">
            <b>Northstar Studio</b>
            <small>Workspace</small>
          </span>
          <FiChevronDown size={15} />
        </div>
        <div className="nav-label">WORKSPACE</div>
        <nav>
          <a
            className={`nav-item ${activePage === "Overview" ? "active" : ""}`}
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              goTo("Overview");
            }}
          >
            <FiHome />
            Overview
          </a>
          <a
            className={`nav-item ${activePage === "Directory" ? "active" : ""}`}
            href="#directory"
            onClick={(e) => {
              e.preventDefault();
              goTo("Directory");
            }}
          >
            <FiUsers />
            Directory<span className="nav-count">40</span>
          </a>
          <a
            className={`nav-item ${activePage === "Teams" ? "active" : ""}`}
            href="#teams"
            onClick={(e) => {
              e.preventDefault();
              goTo("Teams");
            }}
          >
            <FiGrid />
            Teams
          </a>
          <a
            className={`nav-item ${activePage === "Projects" ? "active" : ""}`}
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              goTo("Projects");
            }}
          >
            <FiBriefcase />
            Projects
          </a>
          <a
            className={`nav-item ${activePage === "Analytics" ? "active" : ""}`}
            href="#analytics"
            onClick={(e) => {
              e.preventDefault();
              goTo("Analytics");
            }}
          >
            <FiActivity />
            Analytics
          </a>
        </nav>
        <div className="nav-label tools-label">YOUR TEAMS</div>
        <nav className="team-nav">
          {[
            ["Design", "#8b7cf6"],
            ["Engineering", "#57a88b"],
            ["Marketing", "#ed9b63"],
            ["People", "#6299dc"],
          ].map(([t, c]) => (
            <a
              className={`team-item ${activePage === t ? "team-active" : ""}`}
              href={"#" + t}
              key={t}
              onClick={(e) => {
                e.preventDefault();
                goTo(t);
              }}
            >
              <span style={{ background: c }} />
              {t}
              <FiChevronRight className="team-arrow" />
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <a
            className={`nav-item ${activePage === "Settings" ? "active" : ""}`}
            href="#settings"
            onClick={(e) => {
              e.preventDefault();
              goTo("Settings");
            }}
          >
            <FiSettings />
            Settings
          </a>
          <a
            className={`nav-item ${activePage === "Help & support" ? "active" : ""}`}
            href="#help"
            onClick={(e) => {
              e.preventDefault();
              goTo("Help & support");
            }}
          >
            <FiHelpCircle />
            Help & support
          </a>
          <div className="user-account">
            <img src="https://randomuser.me/api/portraits/women/44.jpg" />
            <span>
              <b>Alex Morgan</b>
              <small>Workspace admin</small>
            </span>
            <FiMoreHorizontal />
          </div>
        </div>
      </aside>
      <main className="main">
        <header className="topbar">
          <div className="breadcrumbs">
            Workspace <FiChevronRight />
            <b>
              {activePage === "Help & support" ? "Help & support" : activePage}
            </b>
          </div>
          <div className="top-actions">
            <span className="search-hint">
              <FiCommand /> K
            </span>
            <button
              className="icon-button theme-toggle"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              {theme === "light" ? <FiMoon /> : <FiSun />}
            </button>
            <div className="notification-wrap">
              <button
                className="icon-button notification"
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                onClick={() => setNotificationsOpen((open) => !open)}
              >
                <FiBell />
                <i />
              </button>
              {notificationsOpen && (
                <section
                  className="notification-panel"
                  aria-label="Notifications"
                >
                  <div className="notification-heading">
                    <b>Notifications</b>
                    <button
                      onClick={() => setNotificationsOpen(false)}
                      aria-label="Close notifications"
                    >
                      <FiX />
                    </button>
                  </div>
                  <div className="notification-item">
                    <span className="notification-dot" />
                    <div>
                      <b>Welcome to Northstar</b>
                      <small>Your workspace is ready to go.</small>
                      <small>Just now</small>
                    </div>
                  </div>
                  <div className="notification-item">
                    <span className="notification-dot muted" />
                    <div>
                      <b>Team activity</b>
                      <small>Your team directory has been updated.</small>
                      <small>Today</small>
                    </div>
                  </div>
                </section>
              )}
            </div>
            <span className="top-divider" />
            <img
              className="top-avatar"
              src="https://randomuser.me/api/portraits/women/44.jpg"
            />
          </div>
        </header>
        <div className="content">
          {activePage === "Directory" ? (
            <>
              <div className="page-heading">
                <div>
                  <div className="eyebrow">
                    <span className="eyebrow-dot" /> PEOPLE & CULTURE
                  </div>
                  <h1>Employee directory</h1>
                  <p className="subtitle">
                    Get to know the people who make Northstar great.
                  </p>
                </div>
                <div className="heading-actions">
                  <button className="button button-light" onClick={exportCsv}>
                    <FiDownload /> Export
                  </button>
                  <button
                    className="button button-primary"
                    onClick={() =>
                      setSelected({ new: true, name: "New employee" })
                    }
                  >
                    <FiPlus /> Add employee
                  </button>
                </div>
              </div>
              <section className="metrics">
                <MetricCard
                  title="Total employees"
                  value={people.length}
                  note={
                    <>
                      <b>+4</b> this quarter
                    </>
                  }
                  icon={FiUsers}
                  tone="violet"
                />
                <MetricCard
                  title="Departments"
                  value={
                    new Set(people.map((person) => person.department)).size
                  }
                  note="Across the company"
                  icon={FiGrid}
                  tone="peach"
                />
                <MetricCard
                  title="On leave today"
                  value={
                    people.filter((person) => person.status === "On leave")
                      .length
                  }
                  note="Check who's away"
                  icon={FiCalendar}
                  tone="mint"
                />
                <MetricCard
                  title="New this month"
                  value="6"
                  note={
                    <>
                      <b>+2</b> vs last month
                    </>
                  }
                  icon={FiActivity}
                  tone="blue"
                />
              </section>
              <section className="directory-card">
                <div className="directory-title">
                  <div>
                    <h2>
                      All employees{" "}
                      <span className="total-pill">{filtered.length}</span>
                    </h2>
                    <p>A complete list of everyone in your organization.</p>
                    {selectedIds.length > 0 && (
                      <p className="selection-note">
                        {selectedIds.length} selected · saved on this device
                      </p>
                    )}
                  </div>
                  <button
                    className="icon-button more-button"
                    aria-label="More options"
                  >
                    <FiMoreHorizontal />
                  </button>
                </div>
                <div className="toolbar">
                  <label className="search-box">
                    <FiSearch />
                    <input
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setPage(1);
                      }}
                      placeholder="Search by name, role, or keyword..."
                    />
                    <kbd>⌘ K</kbd>
                  </label>
                  <div className="filter-wrap">
                    <button
                      className={`filter-button ${department !== "All departments" ? "chosen" : ""}`}
                      onClick={() =>
                        setMenu(menu === "department" ? "" : "department")
                      }
                    >
                      <FiSliders />
                      {department === "All departments"
                        ? "Department"
                        : department}
                      <FiChevronDown />
                    </button>
                    {menu === "department" && (
                      <div className="dropdown">
                        {departments.map((d) => (
                          <button
                            key={d}
                            onClick={() => {
                              setDepartment(d);
                              setPage(1);
                              setMenu("");
                            }}
                          >
                            {d}
                            {department === d && <span>✓</span>}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="filter-wrap">
                    <button
                      className={`filter-button ${status !== "All statuses" ? "chosen" : ""}`}
                      onClick={() => setMenu(menu === "status" ? "" : "status")}
                    >
                      <FiFilter />
                      {status === "All statuses" ? "Status" : status}
                      <FiChevronDown />
                    </button>
                    {menu === "status" && (
                      <div className="dropdown">
                        {["All statuses", "Active", "On leave"].map((s) => (
                          <button
                            key={s}
                            onClick={() => {
                              setStatus(s);
                              setPage(1);
                              setMenu("");
                            }}
                          >
                            {s}
                            {status === s && <span>✓</span>}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <button
                    className="filter-button sort-button"
                    onClick={() => setPeople([...people].reverse())}
                  >
                    <FiArrowDown />
                    Newest
                  </button>
                </div>
                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th className="check-cell">
                          <input
                            type="checkbox"
                            aria-label="Select all employees"
                            checked={
                              shown.length > 0 &&
                              shown.every((person) =>
                                selectedIds.includes(person.id),
                              )
                            }
                            onChange={selectVisible}
                          />
                        </th>
                        <th>
                          NAME <FiArrowDown />
                        </th>
                        <th>ROLE</th>
                        <th>DEPARTMENT</th>
                        <th>LOCATION</th>
                        <th>STATUS</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {shown.map((person) => (
                        <EmployeeRow
                          key={person.id}
                          person={person}
                          selected={selectedIds.includes(person.id)}
                          onSelect={selectEmployee}
                          onOpen={setSelected}
                        />
                      ))}
                    </tbody>
                  </table>
                  {shown.length === 0 && (
                    <div className="empty-state">
                      <span>
                        <FiSearch />
                      </span>
                      <b>No employees found</b>
                      <p>Try a different search or adjust your filters.</p>
                      <button
                        className="button button-light"
                        onClick={() => {
                          setQuery("");
                          setDepartment("All departments");
                          setStatus("All statuses");
                          setPage(1);
                        }}
                      >
                        Clear filters
                      </button>
                    </div>
                  )}
                </div>
                <div className="pagination">
                  <span>
                    Showing{" "}
                    <b>
                      {filtered.length ? (page - 1) * pageSize + 1 : 0}–
                      {Math.min(page * pageSize, filtered.length)}
                    </b>{" "}
                    of <b>{filtered.length}</b> employees
                  </span>
                  <div className="pagination-controls">
                    <button
                      aria-label="Previous page"
                      disabled={page === 1}
                      onClick={() => setPage(page - 1)}
                    >
                      <FiChevronLeft />
                    </button>
                    {Array.from({ length: pages }, (_, i) => i + 1)
                      .slice(
                        Math.max(0, Math.min(page - 2, pages - 3)),
                        Math.max(3, Math.min(page - 2, pages - 3)) + 3,
                      )
                      .map((n) => (
                        <button
                          className={page === n ? "current-page" : ""}
                          key={n}
                          onClick={() => setPage(n)}
                        >
                          {n}
                        </button>
                      ))}
                    <button
                      aria-label="Next page"
                      disabled={page === pages}
                      onClick={() => setPage(page + 1)}
                    >
                      <FiChevronRight />
                    </button>
                  </div>
                </div>
              </section>
              <footer className="footer">
                <span>© 2025 Northstar Studio</span>
                <span>
                  <FiClock /> People make the difference.
                </span>
                <span className="api-note">
                  <i className={apiState === "live" ? "api-live" : ""} />
                  {apiState === "loading"
                    ? "Connecting directory…"
                    : apiState === "live"
                      ? "Live directory data"
                      : "Sample directory data"}
                </span>
              </footer>
            </>
          ) : (
            <WorkspacePage page={activePage} onNavigate={goTo} />
          )}
        </div>
      </main>
      {selected && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) => e.target === e.currentTarget && setSelected(null)}
        >
          <section className="profile-modal">
            <button
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              <FiX />
            </button>
            {selected.new ? (
              <>
                <div className="modal-initials">＋</div>
                <span className="eyebrow">PEOPLE & CULTURE</span>
                <h2>Add an employee</h2>
                <p>
                  New employee profiles can be managed in the full HR workspace.
                </p>
                <button
                  className="button button-primary modal-done"
                  onClick={() => setSelected(null)}
                >
                  Got it
                </button>
              </>
            ) : (
              <>
                <div className="profile-cover" />
                <div className="profile-main">
                  <div className="profile-avatar">
                    {selected.avatar ? (
                      <img src={selected.avatar} alt={selected.name} />
                    ) : (
                      initials(selected.name)
                    )}
                  </div>
                  <span
                    className={`status ${selected.status === "Active" ? "active-status" : "leave-status"}`}
                  >
                    <i />
                    {selected.status}
                  </span>
                  <h2>{selected.name}</h2>
                  <p className="profile-role">
                    {selected.role} <span>·</span> {selected.department}
                  </p>
                  <p className="profile-bio">{selected.bio}</p>
                  <div className="profile-info">
                    <div>
                      <FiMail />
                      <span>
                        <small>EMAIL ADDRESS</small>
                        <b>{selected.email}</b>
                      </span>
                    </div>
                    <div>
                      <FiBriefcase />
                      <span>
                        <small>LOCATION</small>
                        <b>{selected.location}</b>
                      </span>
                    </div>
                    <div>
                      <FiCalendar />
                      <span>
                        <small>JOINED</small>
                        <b>{selected.joined}</b>
                      </span>
                    </div>
                  </div>
                  <button className="button button-light contact-button">
                    <FiMail /> Send a message
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
export default AppLayout;

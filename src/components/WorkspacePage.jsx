import { useState } from "react";
import {
  FiActivity,
  FiArrowUpRight,
  FiBriefcase,
  FiCalendar,
  FiCheck,
  FiChevronRight,
  FiClock,
  FiGrid,
  FiHelpCircle,
  FiMail,
  FiSettings,
  FiUsers,
} from "react-icons/fi";

const teams = [
  {
    name: "Design",
    color: "#8b7cf6",
    people: 6,
    description: "Crafting clear and thoughtful experiences.",
  },
  {
    name: "Engineering",
    color: "#57a88b",
    people: 12,
    description: "Building reliable products, together.",
  },
  {
    name: "Marketing",
    color: "#ed9b63",
    people: 5,
    description: "Sharing the Northstar story with the world.",
  },
  {
    name: "People",
    color: "#6299dc",
    people: 4,
    description: "Making work a place where everyone can thrive.",
  },
  {
    name: "Product",
    color: "#eaa456",
    people: 5,
    description: "Finding the right problems to solve.",
  },
  {
    name: "Operations",
    color: "#58a5b7",
    people: 3,
    description: "Keeping the day-to-day running smoothly.",
  },
  {
    name: "Finance",
    color: "#bd78ad",
    people: 2,
    description: "Helping our business make smart decisions.",
  },
  {
    name: "Sales",
    color: "#d19850",
    people: 3,
    description: "Building lasting customer relationships.",
  },
];

function Heading({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="page-heading workspace-heading">
      <div>
        <div className="eyebrow">
          <span className="eyebrow-dot" />
          {eyebrow}
        </div>
        <h1>{title}</h1>
        <p className="subtitle">{description}</p>
      </div>
      {Icon && (
        <span className="workspace-heading-icon">
          <Icon />
        </span>
      )}
    </div>
  );
}

function Overview({ onNavigate }) {
  return (
    <>
      <Heading
        eyebrow="YOUR WORKSPACE"
        title="Good morning, Alex"
        description="Here's what's happening across Northstar Studio."
        icon={FiActivity}
      />
      <div className="metrics">
        <article className="metric-card">
          <div className="metric-top">
            People{" "}
            <span className="metric-icon violet">
              <FiUsers />
            </span>
          </div>
          <div className="metric-bottom">
            <strong>40</strong>
            <span className="metric-note">
              <b>+4</b> this quarter
            </span>
          </div>
        </article>
        <article className="metric-card">
          <div className="metric-top">
            Teams{" "}
            <span className="metric-icon peach">
              <FiGrid />
            </span>
          </div>
          <div className="metric-bottom">
            <strong>8</strong>
            <span className="metric-note">Across the company</span>
          </div>
        </article>
        <article className="metric-card">
          <div className="metric-top">
            On leave{" "}
            <span className="metric-icon mint">
              <FiCalendar />
            </span>
          </div>
          <div className="metric-bottom">
            <strong>3</strong>
            <span className="metric-note">Today</span>
          </div>
        </article>
        <article className="metric-card">
          <div className="metric-top">
            Open projects{" "}
            <span className="metric-icon blue">
              <FiBriefcase />
            </span>
          </div>
          <div className="metric-bottom">
            <strong>12</strong>
            <span className="metric-note">Across all teams</span>
          </div>
        </article>
      </div>
      <section className="workspace-panel">
        <div className="workspace-panel-heading">
          <div>
            <h2>Quick links</h2>
            <p>Pick up where you left off.</p>
          </div>
        </div>
        <div className="quick-links">
          <button onClick={() => onNavigate("Directory")}>
            <span className="metric-icon violet">
              <FiUsers />
            </span>
            <span>
              <b>Employee directory</b>
              <small>Find a teammate</small>
            </span>
            <FiArrowUpRight />
          </button>
          <button onClick={() => onNavigate("Teams")}>
            <span className="metric-icon peach">
              <FiGrid />
            </span>
            <span>
              <b>Your teams</b>
              <small>Explore team spaces</small>
            </span>
            <FiArrowUpRight />
          </button>
          <button onClick={() => onNavigate("Projects")}>
            <span className="metric-icon mint">
              <FiBriefcase />
            </span>
            <span>
              <b>Projects</b>
              <small>See what's in progress</small>
            </span>
            <FiArrowUpRight />
          </button>
        </div>
      </section>
      <section className="workspace-panel">
        <div className="workspace-panel-heading">
          <div>
            <h2>Coming up</h2>
            <p>Upcoming moments for your team.</p>
          </div>
          <button
            className="text-action"
            onClick={() => onNavigate("Calendar")}
          >
            View calendar <FiChevronRight />
          </button>
        </div>
        <div className="event-row">
          <span className="event-date">
            <b>12</b>
            <small>NOV</small>
          </span>
          <span className="event-copy">
            <b>Design team weekly</b>
            <small>
              <FiClock /> 10:30 AM · Design
            </small>
          </span>
          <span className="event-type">Meeting</span>
        </div>
        <div className="event-row">
          <span className="event-date">
            <b>14</b>
            <small>NOV</small>
          </span>
          <span className="event-copy">
            <b>Northstar town hall</b>
            <small>
              <FiClock /> 2:00 PM · Everyone
            </small>
          </span>
          <span className="event-type">Company</span>
        </div>
      </section>
    </>
  );
}

function Teams({ onNavigate }) {
  return (
    <>
      <Heading
        eyebrow="WORKSPACE"
        title="Your teams"
        description="Meet the groups working together across Northstar."
        icon={FiGrid}
      />
      <div className="team-grid">
        {teams.map((team) => (
          <button
            className="team-card"
            key={team.name}
            onClick={() => onNavigate(team.name)}
          >
            <span
              className="team-card-icon"
              style={{ background: team.color + "18", color: team.color }}
            >
              <FiUsers />
            </span>
            <span className="team-card-count">{team.people} people</span>
            <h2>
              <i style={{ background: team.color }} />
              {team.name}
            </h2>
            <p>{team.description}</p>
            <span className="team-card-link">
              View team <FiArrowUpRight />
            </span>
          </button>
        ))}
      </div>
    </>
  );
}

function TeamDetail({ name, onNavigate }) {
  const team = teams.find((item) => item.name === name);
  if (!team)
    return (
      <EmptyPage
        title={name}
        description="This workspace page is ready to be customized."
        icon={FiGrid}
      />
    );
  return (
    <>
      <Heading
        eyebrow="YOUR TEAMS"
        title={`${team.name} team`}
        description={team.description}
        icon={FiUsers}
      />
      <section className="workspace-panel">
        <div className="workspace-panel-heading">
          <div>
            <h2>Team at a glance</h2>
            <p>A quick look at the people and work in this team.</p>
          </div>
          <span className="team-card-count">{team.people} members</span>
        </div>
        <div className="team-summary">
          <div>
            <small>TEAM MEMBERS</small>
            <b>{team.people}</b>
          </div>
          <div>
            <small>OPEN PROJECTS</small>
            <b>{team.name === "Engineering" ? "4" : "2"}</b>
          </div>
          <div>
            <small>TEAM STATUS</small>
            <b className="healthy-status">
              <i /> All on track
            </b>
          </div>
        </div>
        <button
          className="button button-primary"
          onClick={() => onNavigate("Directory")}
        >
          Browse employee directory <FiArrowUpRight />
        </button>
      </section>
    </>
  );
}

function Projects() {
  const projects = [
    ["Website refresh", "Design", "In progress", 72, "#8b7cf6"],
    ["Customer insights", "Product", "In progress", 48, "#eaa456"],
    ["Mobile app v2", "Engineering", "In progress", 84, "#57a88b"],
    ["Winter campaign", "Marketing", "Planning", 25, "#ed9b63"],
  ];
  return (
    <>
      <Heading
        eyebrow="WORKSPACE"
        title="Projects"
        description="A shared view of the work moving Northstar forward."
        icon={FiBriefcase}
      />
      <section className="workspace-panel">
        <div className="workspace-panel-heading">
          <div>
            <h2>Active projects</h2>
            <p>12 projects across your teams.</p>
          </div>
          <span className="total-pill">4 featured</span>
        </div>
        <div className="project-list">
          {projects.map(([name, team, state, progress, color]) => (
            <article className="project-row" key={name}>
              <span
                className="project-mark"
                style={{ background: color + "18", color }}
              >
                <FiBriefcase />
              </span>
              <span className="project-info">
                <b>{name}</b>
                <small>
                  {team} team · {state}
                </small>
              </span>
              <span className="progress-wrap">
                <span className="progress-track">
                  <i style={{ width: `${progress}%`, background: color }} />
                </span>
                <small>{progress}%</small>
              </span>
              <FiChevronRight className="project-chevron" />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function Analytics() {
  return (
    <>
      <Heading
        eyebrow="WORKSPACE"
        title="People analytics"
        description="A simple overview of your organization at a glance."
        icon={FiActivity}
      />
      <div className="metrics">
        <article className="metric-card">
          <div className="metric-top">
            Headcount{" "}
            <span className="metric-icon violet">
              <FiUsers />
            </span>
          </div>
          <div className="metric-bottom">
            <strong>40</strong>
            <span className="metric-note">
              <b>+11%</b> year over year
            </span>
          </div>
        </article>
        <article className="metric-card">
          <div className="metric-top">
            Departments{" "}
            <span className="metric-icon peach">
              <FiGrid />
            </span>
          </div>
          <div className="metric-bottom">
            <strong>8</strong>
            <span className="metric-note">Teams in total</span>
          </div>
        </article>
        <article className="metric-card">
          <div className="metric-top">
            Active today{" "}
            <span className="metric-icon mint">
              <FiCheck />
            </span>
          </div>
          <div className="metric-bottom">
            <strong>37</strong>
            <span className="metric-note">92% of your team</span>
          </div>
        </article>
        <article className="metric-card">
          <div className="metric-top">
            Avg. tenure{" "}
            <span className="metric-icon blue">
              <FiClock />
            </span>
          </div>
          <div className="metric-bottom">
            <strong>2.4</strong>
            <span className="metric-note">Years at Northstar</span>
          </div>
        </article>
      </div>
      <section className="workspace-panel">
        <div className="workspace-panel-heading">
          <div>
            <h2>Team distribution</h2>
            <p>People across each department.</p>
          </div>
        </div>
        <div className="distribution-list">
          {teams.map((team) => (
            <div className="distribution-row" key={team.name}>
              <span>
                <i style={{ background: team.color }} />
                {team.name}
              </span>
              <div className="distribution-track">
                <i
                  style={{
                    width: `${(team.people / 12) * 100}%`,
                    background: team.color,
                  }}
                />
              </div>
              <b>{team.people}</b>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Settings() {
  const [saved, setSaved] = useState(false);
  return (
    <>
      <Heading
        eyebrow="WORKSPACE"
        title="Settings"
        description="Manage your workspace preferences."
        icon={FiSettings}
      />
      <section className="workspace-panel settings-panel">
        <div className="workspace-panel-heading">
          <div>
            <h2>Workspace preferences</h2>
            <p>These settings are saved in this browser.</p>
          </div>
        </div>
        <label className="setting-row">
          <span>
            <b>Workspace name</b>
            <small>The name your team sees around the workspace.</small>
          </span>
          <input defaultValue="Northstar Studio" />
        </label>
        <label className="setting-row">
          <span>
            <b>Weekly people digest</b>
            <small>Get a small summary of team updates.</small>
          </span>
          <input type="checkbox" defaultChecked />
        </label>
        <button
          className="button button-primary"
          onClick={() => {
            setSaved(true);
            setTimeout(() => setSaved(false), 2200);
          }}
        >
          {saved ? (
            <>
              <FiCheck /> Saved
            </>
          ) : (
            "Save preferences"
          )}
        </button>
      </section>
    </>
  );
}

function Help() {
  const [open, setOpen] = useState(0);
  const items = [
    [
      "How do I find a teammate?",
      "Open Directory and search by name, role, department, or location. You can also narrow the list with the department and status filters.",
    ],
    [
      "Can I export the directory?",
      "Yes. Use the Export button on the Directory page to download the currently filtered employee list as a CSV file.",
    ],
    [
      "Where are my preferences saved?",
      "Search, filters, and selected employees are saved locally in this browser using localStorage.",
    ],
  ];
  return (
    <>
      <Heading
        eyebrow="SUPPORT"
        title="Help & support"
        description="A few quick answers to help you get around."
        icon={FiHelpCircle}
      />
      <section className="workspace-panel">
        <div className="workspace-panel-heading">
          <div>
            <h2>Frequently asked questions</h2>
            <p>Quick tips for using your workspace.</p>
          </div>
        </div>
        <div className="faq-list">
          {items.map(([question, answer], i) => (
            <button
              className={`faq-item ${open === i ? "faq-open" : ""}`}
              key={question}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              <span>
                <b>{question}</b>
                {open === i && <small>{answer}</small>}
              </span>
              <FiChevronRight />
            </button>
          ))}
        </div>
        <div className="help-contact">
          <span className="metric-icon blue">
            <FiMail />
          </span>
          <span>
            <b>Still need a hand?</b>
            <small>Reach out to your workspace administrator.</small>
          </span>
        </div>
      </section>
    </>
  );
}

function EmptyPage({ title, description, icon: Icon = FiCalendar }) {
  return (
    <>
      <Heading
        eyebrow="WORKSPACE"
        title={title}
        description={description}
        icon={Icon}
      />
      <section className="workspace-panel coming-soon">
        <span className="metric-icon violet">
          <Icon />
        </span>
        <h2>{title} is ready for your team</h2>
        <p>
          This page is part of your workspace. You can add the details and tools
          your team needs here.
        </p>
      </section>
    </>
  );
}

export default function WorkspacePage({ page, onNavigate }) {
  if (page === "Overview") return <Overview onNavigate={onNavigate} />;
  if (page === "Teams") return <Teams onNavigate={onNavigate} />;
  if (page === "Projects") return <Projects />;
  if (page === "Analytics") return <Analytics />;
  if (page === "Settings") return <Settings />;
  if (page === "Help & support") return <Help />;
  const team = teams.some((item) => item.name === page);
  if (team) return <TeamDetail name={page} onNavigate={onNavigate} />;
  return (
    <EmptyPage title={page} description="Your workspace calendar and events." />
  );
}

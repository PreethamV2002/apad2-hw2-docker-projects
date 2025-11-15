// src/App.js
import React, { useState } from "react";
import "./App.css";

const initialProjects = [
  {
    id: 1,
    name: "Student Portal Redesign",
    owner: "UX Team",
    status: "In Progress",
    dueDate: "2025-12-01",
    tags: ["UI", "Student Experience"],
    summary: "Redesigning the portal to make registration and grades easier to find."
  },
  {
    id: 2,
    name: "Data Dashboard",
    owner: "Analytics Team",
    status: "Completed",
    dueDate: "2025-10-15",
    tags: ["Data", "Visualization"],
    summary: "Interactive dashboard to track course enrollment and trends."
  },
  {
    id: 3,
    name: "Mobile App Prototype",
    owner: "Innovation Lab",
    status: "Not Started",
    dueDate: "2026-01-20",
    tags: ["Mobile", "Prototype"],
    summary: "Early prototype of a mobile app for campus resources."
  }
];

function App() {
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All"
      ? initialProjects
      : initialProjects.filter((project) => project.status === filter);

  return (
    <div className="App">
      <header className="app-header">
        <h1>Projects</h1>
        <p className="app-subtitle">
          Simple projects page for APAD2 – showing a few example projects with a status filter.
        </p>
      </header>

      <section className="filter-bar">
        <span>Filter by status:</span>
        <button
          className={filter === "All" ? "filter-btn active" : "filter-btn"}
          onClick={() => setFilter("All")}
        >
          All
        </button>
        <button
          className={
            filter === "In Progress" ? "filter-btn active" : "filter-btn"
          }
          onClick={() => setFilter("In Progress")}
        >
          In Progress
        </button>
        <button
          className={filter === "Completed" ? "filter-btn active" : "filter-btn"}
          onClick={() => setFilter("Completed")}
        >
          Completed
        </button>
        <button
          className={
            filter === "Not Started" ? "filter-btn active" : "filter-btn"
          }
          onClick={() => setFilter("Not Started")}
        >
          Not Started
        </button>
      </section>

      <main className="projects-grid">
        {filteredProjects.map((project) => (
          <article key={project.id} className="project-card">
            <h2 className="project-title">{project.name}</h2>
            <p className="project-owner">
              <strong>Owner:</strong> {project.owner}
            </p>
            <p className="project-summary">{project.summary}</p>
            <p className="project-meta">
              <span
                className={`status-pill status-${project.status
                  .replace(" ", "")
                  .toLowerCase()}`}
              >
                {project.status}
              </span>
              <span className="due-date">Due: {project.dueDate}</span>
            </p>
            <div className="tag-row">
              {project.tags.map((tag) => (
                <span key={tag} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </main>
    </div>
  );
}

export default App;

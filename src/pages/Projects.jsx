import { useState } from "react";
import projects from "../data/projects";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDays,
  faChevronDown,
  faFilter,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";

function Projects() {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredProjects =
    statusFilter === "All"
      ? projects
      : projects.filter((p) => p.status === statusFilter);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-7xl">

        <div className="mb-6 flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
            Projects
          </h1>

          <div className="w-full sm:w-auto">
            <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-600">
              <span className="text-blue-700">
                <FontAwesomeIcon icon={faFilter} />
              </span>
              Status Filter
            </label>
            <div className="relative sm:min-w-56">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full appearance-none border border-slate-300 bg-white px-3 py-2.5 pr-10 text-base sm:text-sm font-medium text-slate-700 rounded-none outline-none transition-all duration-200 ease-in-out focus:border-blue-600"
              >
                <option value="All">All Projects</option>
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
              </select>
              <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
                <FontAwesomeIcon icon={faChevronDown} className="text-xs" />
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 ease-in-out hover:shadow-md"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold text-slate-900">
                  {project.name}
                </h2>

                <span
                  className={`px-2 py-1 text-xs font-medium rounded-none ${
                    project.status === "Active"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <p className="mb-2 flex items-center gap-2 text-sm text-slate-700">
                <span className="text-blue-700">
                  <FontAwesomeIcon icon={faCalendarDays} />
                </span>
                <span>Start Date: {project.startDate}</span>
              </p>

              <p className="mb-5 flex items-center gap-2 text-sm text-slate-700">
                <span className="text-blue-700">
                  <FontAwesomeIcon icon={faLocationDot} />
                </span>
                <span>Location: {project.location}</span>
              </p>

              <button
                onClick={() => navigate("/dpr")}
                className="w-full bg-blue-600 px-4 py-2 text-sm font-medium text-white rounded-none transition-all duration-200 ease-in-out hover:bg-blue-700"
              >
                Open DPR
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Projects;

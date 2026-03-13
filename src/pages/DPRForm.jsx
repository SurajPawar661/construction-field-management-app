import { useState } from "react";
import projects from "../data/projects";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faChevronDown,
  faClipboardCheck,
} from "@fortawesome/free-solid-svg-icons";

function DPRForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    project: "",
    date: "",
    weather: "",
    work: "",
    workers: "",
  });

  const [images, setImages] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const files = [...e.target.files];

    if (files.length > 3) {
      setError("You can upload maximum 3 images");
      return;
    }

    setError("");
    setImages(files);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.project || !form.date || !form.weather || !form.work || !form.workers) {
      setError("Please fill all required fields");
      return;
    }

    setError("");
    setLoading(true);

    setTimeout(() => {
      setSuccess(true);
      setLoading(false);

      setTimeout(() => {
        navigate("/projects");
      }, 1500);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-5xl">

        {/* SUCCESS TOAST */}
        {success && (
          <div className="fixed right-6 top-6 z-50 border border-green-300 bg-green-100 px-4 py-3 text-sm text-green-800 shadow">
            DPR submitted successfully
          </div>
        )}

        <div className="mb-6 flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
            Daily Progress Report
          </h1>

          <button
            onClick={() => navigate("/projects")}
            className="inline-flex items-center gap-2 self-start border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 rounded-none transition-all duration-200 ease-in-out hover:border-blue-600 hover:text-blue-700"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
            Back to Projects
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="mb-6 flex items-center gap-2 border-b border-slate-200 pb-3">
            <span className="text-blue-700">
              <FontAwesomeIcon icon={faClipboardCheck} />
            </span>
            <h2 className="text-base font-semibold text-slate-900">
              Report Details
            </h2>
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <p className="mb-4 text-sm text-red-500">{error}</p>
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Project
              </label>

              <div className="relative">
                <select
                  name="project"
                  onChange={handleChange}
                  value={form.project}
                  className="w-full appearance-none border border-slate-300 bg-white px-3 py-2.5 pr-10 text-base sm:text-sm text-slate-900 outline-none rounded-none transition-all duration-200 ease-in-out focus:border-blue-600"
                >
                  <option value="">Select Project</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
                  <FontAwesomeIcon icon={faChevronDown} className="text-xs" />
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Date
              </label>

              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="w-full border border-slate-300 bg-white px-3 py-2.5 text-base sm:text-sm text-slate-900 outline-none rounded-none transition-all duration-200 ease-in-out focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Weather
              </label>

              <div className="relative">
                <select
                  name="weather"
                  onChange={handleChange}
                  value={form.weather}
                  className="w-full appearance-none border border-slate-300 bg-white px-3 py-2.5 pr-10 text-base sm:text-sm text-slate-900 outline-none rounded-none transition-all duration-200 ease-in-out focus:border-blue-600"
                >
                  <option value="">Weather</option>
                  <option value="Sunny">Sunny</option>
                  <option value="Rainy">Rainy</option>
                  <option value="Cloudy">Cloudy</option>
                </select>
                <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
                  <FontAwesomeIcon icon={faChevronDown} className="text-xs" />
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Worker Count
              </label>

              <input
                type="number"
                name="workers"
                value={form.workers}
                onChange={handleChange}
                placeholder="Worker Count"
                className="w-full border border-slate-300 bg-white px-3 py-2.5 text-base sm:text-sm text-slate-900 outline-none rounded-none transition-all duration-200 ease-in-out focus:border-blue-600"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Work Description
            </label>

            <textarea
              name="work"
              value={form.work}
              onChange={handleChange}
              rows={5}
              placeholder="Work description"
              className="w-full border border-slate-300 bg-white px-3 py-2.5 text-base sm:text-sm text-slate-900 outline-none rounded-none transition-all duration-200 ease-in-out focus:border-blue-600"
            />
          </div>

          <div className="mt-4">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Upload Site Images (max 3)
            </label>

            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImage}
              className="w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 file:mr-4 file:rounded-none file:border-0 file:bg-blue-600 file:px-3 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-blue-700"
            />

            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-6">
              {images.map((img, index) => (
                <img
                  key={index}
                  src={URL.createObjectURL(img)}
                  className="h-20 w-full border border-slate-200 object-cover"
                  alt={`Site upload ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="mt-6">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 px-5 py-2.5 text-sm font-medium text-white rounded-none transition-all duration-200 ease-in-out hover:bg-blue-700 disabled:opacity-70"
            >
              {loading ? "Submitting..." : "Submit DPR"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default DPRForm;

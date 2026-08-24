import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getModulesBySemester } from "../api/modules";
import type { Module } from "../types";

export default function Modules() {
  const { semesterId } = useParams<{ semesterId: string }>();
  const navigate = useNavigate();

  const [modules, setModules] = useState<Module[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    console.log("MODULES semesterId:", semesterId);

    if (!semesterId) {
      setError("Semester ID is missing.");
      setLoading(false);
      return;
    }

    loadModules(semesterId);
  }, [semesterId]);

  async function loadModules(id: string) {
    try {
      setLoading(true);
      setError(null);

      console.log("Loading modules for semester:", id);

      const data = await getModulesBySemester(id);

      console.log("Modules received from Supabase:", data);

      setModules(data);
    } catch (error) {
      console.error("LOAD MODULES ERROR:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Failed to load modules."
      );
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="rounded-xl border bg-white p-8 text-center shadow-sm">
          <p className="text-gray-500">
            Loading modules...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6">
          <h2 className="mb-2 text-lg font-semibold text-red-700">
            Error loading modules
          </h2>

          <p className="text-sm text-red-600">
            {error}
          </p>

          <p className="mt-4 text-xs text-gray-500">
            Semester ID: {semesterId ?? "missing"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Modules
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Semester ID: {semesterId}
        </p>
      </div>

      {modules.length === 0 ? (
        <div className="rounded-xl border bg-white p-8 text-center">
          <h2 className="text-lg font-semibold text-gray-700">
            No modules found
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            There are no modules associated with this semester.
          </p>

          <p className="mt-4 break-all text-xs text-gray-400">
            Semester ID: {semesterId}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => (
            <div
              key={module.id}
              onClick={() =>
                navigate(`/modules/${module.id}/subjects`)
              }
              className="cursor-pointer rounded-xl border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h2 className="text-xl font-semibold text-gray-800">
                {module.name}
              </h2>

              <p className="mt-2 text-xs text-gray-400">
                Module ID: {module.id}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
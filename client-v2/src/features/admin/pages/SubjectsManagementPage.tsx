import { useEffect, useState } from "react";

import { getFaculties } from "../../faculties/api/faculties";
import { getSpecialtiesByFaculty } from "../../specialties/api/specialties";
import { getLevelsBySpecialty } from "../../levels/api/levels";
import { getSemestersByLevel } from "../../semesters/api/semesters";

import {
  addModule,
  getModulesBySemester,
} from "../../modules/api/modules";

import {
  getSubjectsByModule,
  addSubject,
  deleteSubject,
} from "../../subjects/api/subjects";

export default function SubjectsManagementPage() {
  const [faculties, setFaculties] = useState<any[]>([]);
  const [specialties, setSpecialties] = useState<any[]>([]);
  const [levels, setLevels] = useState<any[]>([]);
  const [semesters, setSemesters] = useState<any[]>([]);
  const [modules, setModules] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);

  const [selectedFacultyId, setSelectedFacultyId] = useState("");
  const [selectedSpecialtyId, setSelectedSpecialtyId] = useState("");
  const [selectedLevelId, setSelectedLevelId] = useState("");
  const [selectedSemesterId, setSelectedSemesterId] = useState("");
  const [selectedModuleId, setSelectedModuleId] = useState("");

  const [moduleName, setModuleName] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [description, setDescription] = useState("");

  const [loadingFaculties, setLoadingFaculties] = useState(true);
  const [loadingSpecialties, setLoadingSpecialties] = useState(false);
  const [loadingLevels, setLoadingLevels] = useState(false);
  const [loadingSemesters, setLoadingSemesters] = useState(false);
  const [loadingModules, setLoadingModules] = useState(false);
  const [loadingSubjects, setLoadingSubjects] = useState(false);

  const [creatingModule, setCreatingModule] = useState(false);
  const [creatingSubject, setCreatingSubject] = useState(false);

  const [error, setError] = useState("");

  // =====================================================
  // Load Faculties
  // =====================================================

  useEffect(() => {
    async function loadFaculties() {
      try {
        setError("");

        const data = await getFaculties();

        setFaculties(data || []);
      } catch (err) {
        console.error("FACULTIES ERROR:", err);

        setError("Failed to load faculties.");
      } finally {
        setLoadingFaculties(false);
      }
    }

    loadFaculties();
  }, []);

  // =====================================================
  // Load Specialties
  // =====================================================

  useEffect(() => {
    async function loadSpecialties() {
      setSpecialties([]);
      setLevels([]);
      setSemesters([]);
      setModules([]);
      setSubjects([]);

      setSelectedSpecialtyId("");
      setSelectedLevelId("");
      setSelectedSemesterId("");
      setSelectedModuleId("");

      if (!selectedFacultyId) {
        return;
      }

      try {
        setLoadingSpecialties(true);
        setError("");

        const data = await getSpecialtiesByFaculty(
          selectedFacultyId
        );

        setSpecialties(data || []);
      } catch (err) {
        console.error("SPECIALTIES ERROR:", err);

        setError("Failed to load specialties.");
      } finally {
        setLoadingSpecialties(false);
      }
    }

    loadSpecialties();
  }, [selectedFacultyId]);

  // =====================================================
  // Load Levels
  // =====================================================

  useEffect(() => {
    async function loadLevels() {
      setLevels([]);
      setSemesters([]);
      setModules([]);
      setSubjects([]);

      setSelectedLevelId("");
      setSelectedSemesterId("");
      setSelectedModuleId("");

      if (!selectedSpecialtyId) {
        return;
      }

      try {
        setLoadingLevels(true);
        setError("");

        const data = await getLevelsBySpecialty(
          selectedSpecialtyId
        );

        setLevels(data || []);
      } catch (err) {
        console.error("LEVELS ERROR:", err);

        setError("Failed to load levels.");
      } finally {
        setLoadingLevels(false);
      }
    }

    loadLevels();
  }, [selectedSpecialtyId]);

  // =====================================================
  // Load Semesters
  // =====================================================

  useEffect(() => {
    async function loadSemesters() {
      setSemesters([]);
      setModules([]);
      setSubjects([]);

      setSelectedSemesterId("");
      setSelectedModuleId("");

      if (!selectedLevelId) {
        return;
      }

      try {
        setLoadingSemesters(true);
        setError("");

        const data = await getSemestersByLevel(
          selectedLevelId
        );

        console.log(
          "SEMESTERS FOR LEVEL:",
          selectedLevelId,
          data
        );

        setSemesters(data || []);
      } catch (err) {
        console.error("SEMESTERS ERROR:", err);

        setError("Failed to load semesters.");
      } finally {
        setLoadingSemesters(false);
      }
    }

    loadSemesters();
  }, [selectedLevelId]);

  // =====================================================
  // Load Modules
  // =====================================================

  async function loadModules(semesterId: string) {
    if (!semesterId) {
      setModules([]);
      return;
    }

    try {
      setLoadingModules(true);
      setError("");

      const data = await getModulesBySemester(
        semesterId
      );

      console.log(
        "MODULES FOR SEMESTER:",
        semesterId,
        data
      );

      setModules(data || []);
    } catch (err) {
      console.error("MODULES ERROR:", err);

      setError("Failed to load modules.");
    } finally {
      setLoadingModules(false);
    }
  }

  // =====================================================
  // Semester Change
  // =====================================================

  function handleSemesterChange(
    semesterId: string
  ) {
    setSelectedSemesterId(semesterId);

    setSelectedModuleId("");

    setSubjects([]);

    setModules([]);

    if (!semesterId) {
      return;
    }

    loadModules(semesterId);
  }

  // =====================================================
  // Create Module
  // =====================================================

  async function handleCreateModule() {
    if (
      !moduleName.trim() ||
      !selectedSemesterId ||
      !selectedSpecialtyId
    ) {
      return;
    }

    try {
      setCreatingModule(true);
      setError("");

      const newModule = await addModule(
        moduleName,
        selectedSemesterId,
        selectedSpecialtyId
      );

      console.log(
        "MODULE CREATED:",
        newModule
      );

      setModuleName("");

      await loadModules(
        selectedSemesterId
      );

      setSelectedModuleId(
        newModule.id
      );

      await loadSubjects(
        newModule.id
      );
    } catch (err) {
      console.error(
        "CREATE MODULE ERROR:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "Failed to create module."
      );
    } finally {
      setCreatingModule(false);
    }
  }

  // =====================================================
  // Load Subjects
  // =====================================================

  async function loadSubjects(
    moduleId: string
  ) {
    if (!moduleId) {
      setSubjects([]);
      return;
    }

    try {
      setLoadingSubjects(true);
      setError("");

      const data =
        await getSubjectsByModule(
          moduleId
        );

      console.log(
        "SUBJECTS FOR MODULE:",
        moduleId,
        data
      );

      setSubjects(data || []);
    } catch (err) {
      console.error(
        "SUBJECTS ERROR:",
        err
      );

      setError(
        "Failed to load subjects."
      );
    } finally {
      setLoadingSubjects(false);
    }
  }

  // =====================================================
  // Module Change
  // =====================================================

  function handleModuleChange(
    moduleId: string
  ) {
    setSelectedModuleId(moduleId);

    setSubjects([]);

    if (!moduleId) {
      return;
    }

    loadSubjects(moduleId);
  }

  // =====================================================
  // Add Subject
  // =====================================================

  async function handleAddSubject() {
    if (
      !subjectName.trim() ||
      !selectedSpecialtyId ||
      !selectedModuleId
    ) {
      return;
    }

    try {
      setCreatingSubject(true);
      setError("");

      await addSubject(
        subjectName,
        description,
        selectedSpecialtyId,
        selectedModuleId
      );

      setSubjectName("");

      setDescription("");

      await loadSubjects(
        selectedModuleId
      );
    } catch (err) {
      console.error(
        "ADD SUBJECT ERROR:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "Failed to add subject."
      );
    } finally {
      setCreatingSubject(false);
    }
  }

  // =====================================================
  // Delete Subject
  // =====================================================

  async function handleDeleteSubject(
    subjectId: string
  ) {
    const confirmed =
      window.confirm(
        "Are you sure you want to delete this subject?"
      );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await deleteSubject(
        subjectId
      );

      setSubjects(
        (current) =>
          current.filter(
            (subject) =>
              subject.id !==
              subjectId
          )
      );
    } catch (err) {
      console.error(
        "DELETE SUBJECT ERROR:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "Failed to delete subject."
      );
    }
  }

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="space-y-6 p-6">

      {/* Header */}

      <div>
        <h1 className="text-3xl font-bold">
          Subjects Management
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Create modules and manage
          their subjects.
        </p>
      </div>

      {/* Error */}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* =================================================
          Faculty
      ================================================= */}

      <div className="space-y-2">
        <label className="text-sm font-medium">
          Faculty
        </label>

        <select
          value={selectedFacultyId}
          onChange={(e) =>
            setSelectedFacultyId(
              e.target.value
            )
          }
          disabled={
            loadingFaculties
          }
          className="w-full rounded-lg border bg-white px-3 py-2"
        >
          <option value="">
            {loadingFaculties
              ? "Loading faculties..."
              : "Select Faculty"}
          </option>

          {faculties.map(
            (faculty) => (
              <option
                key={faculty.id}
                value={faculty.id}
              >
                {faculty.name}
              </option>
            )
          )}
        </select>
      </div>

      {/* =================================================
          Specialty
      ================================================= */}

      <div className="space-y-2">
        <label className="text-sm font-medium">
          Specialty
        </label>

        <select
          value={
            selectedSpecialtyId
          }
          onChange={(e) =>
            setSelectedSpecialtyId(
              e.target.value
            )
          }
          disabled={
            !selectedFacultyId ||
            loadingSpecialties
          }
          className="w-full rounded-lg border bg-white px-3 py-2"
        >
          <option value="">
            {!selectedFacultyId
              ? "Select Faculty first"
              : loadingSpecialties
              ? "Loading specialties..."
              : "Select Specialty"}
          </option>

          {specialties.map(
            (specialty) => (
              <option
                key={specialty.id}
                value={specialty.id}
              >
                {specialty.name}
              </option>
            )
          )}
        </select>
      </div>

      {/* =================================================
          Level
      ================================================= */}

      <div className="space-y-2">
        <label className="text-sm font-medium">
          Level
        </label>

        <select
          value={
            selectedLevelId
          }
          onChange={(e) =>
            setSelectedLevelId(
              e.target.value
            )
          }
          disabled={
            !selectedSpecialtyId ||
            loadingLevels
          }
          className="w-full rounded-lg border bg-white px-3 py-2"
        >
          <option value="">
            {!selectedSpecialtyId
              ? "Select Specialty first"
              : loadingLevels
              ? "Loading levels..."
              : "Select Level"}
          </option>

          {levels.map(
            (level) => (
              <option
                key={level.id}
                value={level.id}
              >
                {level.name}
              </option>
            )
          )}
        </select>
      </div>

      {/* =================================================
          Semester
      ================================================= */}

      <div className="space-y-2">
        <label className="text-sm font-medium">
          Semester
        </label>

        <select
          value={
            selectedSemesterId
          }
          onChange={(e) =>
            handleSemesterChange(
              e.target.value
            )
          }
          disabled={
            !selectedLevelId ||
            loadingSemesters
          }
          className="w-full rounded-lg border bg-white px-3 py-2"
        >
          <option value="">
            {!selectedLevelId
              ? "Select Level first"
              : loadingSemesters
              ? "Loading semesters..."
              : semesters.length ===
                0
              ? "No semesters found"
              : "Select Semester"}
          </option>

          {semesters.map(
            (semester) => (
              <option
                key={semester.id}
                value={semester.id}
              >
                {semester.name
                  ? semester.name
                  : `Semester ${semester.semester_number}`}
              </option>
            )
          )}
        </select>
      </div>

      {/* =================================================
          Create Module
      ================================================= */}

      {selectedSemesterId && (
        <div className="rounded-xl border bg-white p-5 shadow-sm">

          <h2 className="mb-1 text-xl font-semibold">
            Create Module
          </h2>

          <p className="mb-4 text-sm text-gray-500">
            Enter the module name
            for this semester.
          </p>

          <div className="flex flex-col gap-3 md:flex-row">

            <input
              type="text"
              value={moduleName}
              onChange={(e) =>
                setModuleName(
                  e.target.value
                )
              }
              placeholder="Module name"
              className="flex-1 rounded-lg border px-3 py-2"
            />

            <button
              type="button"
              onClick={
                handleCreateModule
              }
              disabled={
                creatingModule ||
                !moduleName.trim()
              }
              className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {creatingModule
                ? "Creating..."
                : "Create Module"}
            </button>

          </div>
        </div>
      )}

      {/* =================================================
          Existing Modules
      ================================================= */}

      {selectedSemesterId && (
        <div className="space-y-2">

          <label className="text-sm font-medium">
            Existing Modules
          </label>

          <select
            value={
              selectedModuleId
            }
            onChange={(e) =>
              handleModuleChange(
                e.target.value
              )
            }
            disabled={
              loadingModules
            }
            className="w-full rounded-lg border bg-white px-3 py-2"
          >
            <option value="">
              {loadingModules
                ? "Loading modules..."
                : modules.length === 0
                ? "No modules yet"
                : "Select Module"}
            </option>

            {modules.map(
              (module) => (
                <option
                  key={module.id}
                  value={module.id}
                >
                  {module.name}
                </option>
              )
            )}
          </select>

        </div>
      )}

      {/* =================================================
          Add Subject
      ================================================= */}

      {selectedModuleId && (
        <div className="rounded-xl border bg-white p-5 shadow-sm">

          <h2 className="mb-1 text-xl font-semibold">
            Add Subject
          </h2>

          <p className="mb-4 text-sm text-gray-500">
            Add a subject to the
            selected module.
          </p>

          <div className="space-y-4">

            <input
              type="text"
              value={subjectName}
              onChange={(e) =>
                setSubjectName(
                  e.target.value
                )
              }
              placeholder="Subject name"
              className="w-full rounded-lg border px-3 py-2"
            />

            <textarea
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
              placeholder="Description (optional)"
              rows={3}
              className="w-full rounded-lg border px-3 py-2"
            />

            <button
              type="button"
              onClick={
                handleAddSubject
              }
              disabled={
                creatingSubject ||
                !subjectName.trim()
              }
              className="rounded-lg bg-green-600 px-5 py-2 text-white hover:bg-green-700 disabled:opacity-50"
            >
              {creatingSubject
                ? "Adding..."
                : "Add Subject"}
            </button>

          </div>
        </div>
      )}

      {/* =================================================
          Subjects List
      ================================================= */}

      {selectedModuleId && (
        <div>

          <div className="mb-4 flex items-center justify-between">

            <h2 className="text-xl font-semibold">
              Subjects
            </h2>

            <span className="text-sm text-gray-500">
              {subjects.length}{" "}
              subject
              {subjects.length ===
              1
                ? ""
                : "s"}
            </span>

          </div>

          {loadingSubjects ? (
            <div className="rounded-xl border bg-white p-8 text-center text-gray-500">
              Loading subjects...
            </div>
          ) : subjects.length ===
            0 ? (
            <div className="rounded-xl border border-dashed p-8 text-center text-gray-500">
              No subjects found
              for this module.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">

              {subjects.map(
                (subject) => (
                  <div
                    key={subject.id}
                    className="rounded-xl border bg-white p-5 shadow-sm"
                  >

                    <h3 className="font-semibold">
                      {subject.name}
                    </h3>

                    {subject.description && (
                      <p className="mt-2 text-sm text-gray-500">
                        {
                          subject.description
                        }
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        handleDeleteSubject(
                          subject.id
                        )
                      }
                      className="mt-4 text-sm text-red-600 hover:underline"
                    >
                      Delete
                    </button>

                  </div>
                )
              )}

            </div>
          )}

        </div>
      )}

    </div>
  );
}
import { supabase } from "../../../lib/supabaseClient";

export interface AdminStats {
  totalUsers: number;
  students: number;
  eliteStudents: number;
  professors: number;
  admins: number;

  universities: number;
  faculties: number;
  specialties: number;
  levels: number;
  semesters: number;
  modules: number;
  subjects: number;
  posts: number;
}

async function countRows(table: string): Promise<number> {
  const { count, error } = await supabase
    .from(table)
    .select("*", {
      count: "exact",
      head: true,
    });

  if (error) {
    throw error;
  }

  return count ?? 0;
}

export async function getAdminStats(): Promise<AdminStats> {
  /*
   * =========================
   * Users
   * =========================
   */

  const {
    data: profiles,
    error: profilesError,
  } = await supabase
    .from("profiles")
    .select("role");

  if (profilesError) {
    throw profilesError;
  }

  const users = profiles ?? [];

  /*
   * =========================
   * Academic / Platform Stats
   * =========================
   */

  const [
    universities,
    faculties,
    specialties,
    levels,
    semesters,
    modules,
    subjects,
    posts,
  ] = await Promise.all([
    countRows("universities"),
    countRows("faculties"),
    countRows("specialties"),
    countRows("levels"),
    countRows("semesters"),
    countRows("modules"),
    countRows("subjects"),
    countRows("posts"),
  ]);

  /*
   * =========================
   * Result
   * =========================
   */

  return {
    totalUsers: users.length,

    students: users.filter(
      (user) => user.role === "student"
    ).length,

    eliteStudents: users.filter(
      (user) => user.role === "elite_student"
    ).length,

    professors: users.filter(
      (user) => user.role === "professor"
    ).length,

    admins: users.filter(
      (user) => user.role === "admin"
    ).length,

    universities,
    faculties,
    specialties,
    levels,
    semesters,
    modules,
    subjects,
    posts,
  };
}
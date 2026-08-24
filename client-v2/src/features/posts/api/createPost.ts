import { supabase } from "../../../lib/supabaseClient";

import type {
  AudienceType,
  AcademicPostType,
} from "../types/post";

// =====================================================
// Types
// =====================================================

interface CreatePostData {
  content: string;

  images?: File[];

  pdf?: File | null;

  audienceType: AudienceType;

  academicType?: AcademicPostType | null;

  universityId?: string | null;

  facultyId?: string | null;

  specialtyId?: string | null;

  levelId?: string | null;

  semesterId?: string | null;

  moduleId?: string | null;

  // ===================================================
  // Academic Information
  // ===================================================

  subjectName?: string | null;

  teacherName?: string | null;

  academicYear?: string | null;
}

// =====================================================
// Create Post
// =====================================================

export async function createPost({
  content,
  images = [],
  pdf = null,

  audienceType,
  academicType = null,

  universityId = null,
  facultyId = null,
  specialtyId = null,
  levelId = null,
  semesterId = null,
  moduleId = null,

  subjectName = null,
  teacherName = null,
  academicYear = null,
}: CreatePostData) {
  // ===================================================
  // 1. Validate Content
  // ===================================================

  const cleanContent =
    content.trim();

  if (!cleanContent) {
    throw new Error(
      "محتوى المنشور مطلوب."
    );
  }

  // ===================================================
  // 2. Current User
  // ===================================================

  const {
    data: {
      user,
    },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) {
    console.error(
      "AUTH ERROR:",
      userError
    );

    throw userError;
  }

  if (!user) {
    throw new Error(
      "يجب تسجيل الدخول أولًا."
    );
  }

  // ===================================================
  // 3. Validate Semester
  // ===================================================

  if (
    audienceType === "semester" &&
    !semesterId
  ) {
    throw new Error(
      "معرف السداسي مطلوب لهذا المنشور."
    );
  }

  // ===================================================
  // 4. Get Current Profile
  // ===================================================

  const {
    data: profile,
    error: profileError,
  } = await supabase
    .from("profiles")
    .select(`
      faculty_id,
      specialty_id
    `)
    .eq(
      "user_id",
      user.id
    )
    .maybeSingle();

  if (profileError) {
    console.error(
      "PROFILE ERROR:",
      profileError
    );

    throw profileError;
  }

  if (!profile) {
    throw new Error(
      "لم يتم العثور على الملف الشخصي."
    );
  }

  // ===================================================
  // 5. Resolve Semester Context
  // ===================================================

  let semesterContext: {
    id: string;
    level_id: string;
    specialty_id: string;
  } | null = null;

  if (
    audienceType === "semester" &&
    semesterId
  ) {
    const {
      data,
      error,
    } = await supabase
      .from("semesters")
      .select(`
        id,
        level_id,
        levels!inner (
          specialty_id
        )
      `)
      .eq(
        "id",
        semesterId
      )
      .maybeSingle();

    if (error) {
      console.error(
        "SEMESTER VALIDATION ERROR:",
        error
      );

      throw error;
    }

    if (!data) {
      throw new Error(
        "السداسي غير موجود."
      );
    }

    const levelData =
      Array.isArray(data.levels)
        ? data.levels[0]
        : data.levels;

    const semesterSpecialtyId =
      levelData?.specialty_id ??
      null;

    if (!semesterSpecialtyId) {
      throw new Error(
        "تعذر تحديد تخصص هذا السداسي."
      );
    }

    semesterContext = {
      id: data.id,

      level_id:
        data.level_id,

      specialty_id:
        semesterSpecialtyId,
    };
  }

  // ===================================================
  // 6. Academic Context
  // ===================================================

  const isSemesterPost =
    audienceType === "semester";

  const finalFacultyId =
    isSemesterPost
      ? profile.faculty_id ?? null
      : facultyId;

  const finalSpecialtyId =
    isSemesterPost
      ? semesterContext?.specialty_id ??
        null
      : specialtyId;

  const finalLevelId =
    isSemesterPost
      ? semesterContext?.level_id ??
        null
      : levelId;

  const finalSemesterId =
    isSemesterPost
      ? semesterContext?.id ?? null
      : semesterId;

  // ===================================================
  // 7. Resolve University
  // ===================================================

  let resolvedUniversityId =
    universityId;

  if (
    !resolvedUniversityId &&
    finalFacultyId
  ) {
    const {
      data: faculty,
      error: facultyError,
    } = await supabase
      .from("faculties")
      .select(
        "university_id"
      )
      .eq(
        "id",
        finalFacultyId
      )
      .maybeSingle();

    if (facultyError) {
      console.error(
        "FACULTY ERROR:",
        facultyError
      );

      throw facultyError;
    }

    resolvedUniversityId =
      faculty?.university_id ??
      null;
  }

  // ===================================================
  // 8. Upload Images
  // ===================================================

  const imageUrls: string[] = [];

  for (const image of images) {
    const safeName =
      image.name
        .replace(
          /\s+/g,
          "-"
        )
        .replace(
          /[^a-zA-Z0-9._-]/g,
          ""
        );

    const imageName =
      `${user.id}/${Date.now()}-${crypto.randomUUID()}-${safeName}`;

    const {
      error: uploadError,
    } = await supabase.storage
      .from("posts")
      .upload(
        imageName,
        image,
        {
          upsert: false,
        }
      );

    if (uploadError) {
      console.error(
        "IMAGE UPLOAD ERROR:",
        uploadError
      );

      throw uploadError;
    }

    const {
      data: publicUrlData,
    } = supabase.storage
      .from("posts")
      .getPublicUrl(
        imageName
      );

    imageUrls.push(
      publicUrlData.publicUrl
    );
  }

  // ===================================================
  // 9. Upload PDF
  // ===================================================

  let pdfUrl: string | null =
    null;

  let pdfName: string | null =
    null;

  if (pdf) {
    const safePdfName =
      pdf.name
        .replace(
          /\s+/g,
          "-"
        )
        .replace(
          /[^a-zA-Z0-9._-]/g,
          ""
        );

    const storagePdfName =
      `${user.id}/${Date.now()}-${crypto.randomUUID()}-${safePdfName}`;

    const {
      error: pdfUploadError,
    } = await supabase.storage
      .from("posts")
      .upload(
        storagePdfName,
        pdf,
        {
          upsert: false,
        }
      );

    if (pdfUploadError) {
      console.error(
        "PDF UPLOAD ERROR:",
        pdfUploadError
      );

      throw pdfUploadError;
    }

    const {
      data: publicPdfData,
    } = supabase.storage
      .from("posts")
      .getPublicUrl(
        storagePdfName
      );

    pdfUrl =
      publicPdfData.publicUrl;

    pdfName =
      pdf.name;
  }

  // ===================================================
  // 10. Clean Academic Information
  // ===================================================

  const cleanSubjectName =
    subjectName?.trim() || null;

  const cleanTeacherName =
    teacherName?.trim() || null;

  const cleanAcademicYear =
    academicYear?.trim() || null;

  // ===================================================
  // 11. Build Payload
  // ===================================================

  const postPayload = {
    // Owner
    user_id:
      user.id,

    // Content
    content:
      cleanContent,

    // Media
    images_urls:
      imageUrls,

    pdf_url:
      pdfUrl,

    pdf_name:
      pdfName,

    // Audience
    audience_type:
      audienceType,

    academic_type:
      academicType,

    // Academic information
    subject_name:
      cleanSubjectName,

    teacher_name:
      cleanTeacherName,

    academic_year:
      cleanAcademicYear,

    // Academic context
    university_id:
      resolvedUniversityId,

    faculty_id:
      finalFacultyId,

    specialty_id:
      finalSpecialtyId,

    level_id:
      finalLevelId,

    semester_id:
      finalSemesterId,

    module_id:
      isSemesterPost
        ? null
        : moduleId,
  };

  // ===================================================
  // 12. Debug
  // ===================================================

  console.log(
    "CREATE POST PAYLOAD:",
    postPayload
  );

  // ===================================================
  // 13. Insert
  // ===================================================

  const {
    data,
    error,
  } = await supabase
    .from("posts")
    .insert(
      postPayload
    )
    .select("*")
    .single();

  // ===================================================
  // 14. Handle Error
  // ===================================================

  if (error) {
    console.error(
      "CREATE POST ERROR:",
      error
    );

    console.error(
      "FAILED POST DATA:",
      postPayload
    );

    if (
      error.code === "42501"
    ) {
      throw new Error(
        "ليس لديك صلاحية نشر هذا المنشور في هذا السداسي."
      );
    }

    throw error;
  }

  // ===================================================
  // 15. Success
  // ===================================================

  console.log(
    "POST CREATED:",
    data
  );

  return data;
}
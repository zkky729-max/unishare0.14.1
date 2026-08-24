import { supabase } from "../../../lib/supabaseClient";

/**
 * حذف مستخدم من جدول profiles.
 *
 * ملاحظة:
 * هذا يحذف سجل المستخدم من profiles فقط.
 * حذف حساب Supabase Auth نفسه يحتاج صلاحيات Admin/Service Role
 * ولا يجب تنفيذها من المتصفح باستخدام anon key.
 */
export async function deleteUser(
  userId: string
): Promise<void> {
  if (!userId) {
    throw new Error("معرف المستخدم غير موجود");
  }

  const { error } = await supabase
    .from("profiles")
    .delete()
    .eq("user_id", userId);

  if (error) {
    console.error("DELETE USER ERROR:", error);
    throw error;
  }
}
import { supabase } from "../../../lib/supabaseClient";

import type {
  UserGamification,
  GemTransaction,
} from "../types/gamification";

export async function getUserGamification(): Promise<{
  gamification: UserGamification | null;
  transactions: GemTransaction[];
}> {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) {
    throw new Error(userError.message);
  }

  if (!user) {
    throw new Error("المستخدم غير مسجل الدخول");
  }

  const { data: gamification, error: gamificationError } =
    await supabase
      .from("user_gamification")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle();

  if (gamificationError) {
    throw new Error(gamificationError.message);
  }

  const { data: transactions, error: transactionsError } =
    await supabase
      .from("gem_transactions")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", {
        ascending: false,
      })
      .limit(20);

  if (transactionsError) {
    throw new Error(transactionsError.message);
  }

  return {
    gamification,
    transactions: transactions ?? [],
  };
}
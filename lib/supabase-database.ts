export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type Table<Row, Insert = Row, Update = Partial<Row>> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };
  public: {
    Tables: {
      challenge_definitions: Table<{
        id: string;
        slug: string;
        title: string;
        description: string | null;
        challenge_type: string;
        difficulty: string;
        security_area_id: string | null;
        security_topic_id: string | null;
        security_skill_id: string | null;
        scenario_text: string | null;
        options: Json | null;
        correct_choice_index: number;
        explanation: string | null;
        warning_signs: Json | null;
        base_xp: number;
        bonus_xp: number;
        region: string;
        active: boolean;
        sort_order: number;
        created_at: string;
        updated_at: string;
        mission_id: string | null;
        mission_order: number | null;
        scenario_id: string | null;
        scenario_variant_id: string | null;
        time_limit_seconds: number | null;
      }>;
      challenge_attempts: Table<{
        id: string;
        user_id: string;
        challenge_id: string;
        status: string;
        selected_choice_index: number | null;
        is_correct: boolean | null;
        score_percent: number | null;
        xp_earned: number;
        started_at: string;
        completed_at: string | null;
      }, {
        id?: string;
        user_id: string;
        challenge_id: string;
        status?: string;
        selected_choice_index?: number | null;
        is_correct?: boolean | null;
        score_percent?: number | null;
        xp_earned?: number;
        started_at?: string;
        completed_at?: string | null;
      }>;
      challenge_answers: Table<{
        id: string;
        attempt_id: string;
        user_id: string;
        selected_choice_index: number;
        answered_at: string;
        is_correct: boolean;
        xp_earned: number;
      }, {
        id?: string;
        attempt_id: string;
        user_id: string;
        selected_choice_index: number;
        answered_at?: string;
        is_correct: boolean;
        xp_earned?: number;
      }>;
      challenge_user_stats: Table<{
        user_id: string;
        total_xp: number;
        total_attempts: number;
        correct_attempts: number;
        accuracy_percent: number;
        current_streak: number;
        best_streak: number;
        level: number;
        last_challenge_at: string | null;
        updated_at: string;
      }, {
        user_id: string;
        total_xp?: number;
        total_attempts?: number;
        correct_attempts?: number;
        accuracy_percent?: number;
        current_streak?: number;
        best_streak?: number;
        level?: number;
        last_challenge_at?: string | null;
        updated_at?: string;
      }>;
      challenge_missions: Table<{
        id: string;
        challenge_count: number;
        completion_xp: number;
        completion_badge_id: string | null;
        active: boolean;
      }>;
      challenge_mission_progress: Table<{
        user_id: string;
        mission_id: string;
        status: string;
        completed_challenges: number;
        total_challenges: number;
        xp_earned: number;
        started_at: string | null;
        completed_at: string | null;
        updated_at: string;
      }, {
        user_id: string;
        mission_id: string;
        status?: string;
        completed_challenges?: number;
        total_challenges?: number;
        xp_earned?: number;
        started_at?: string | null;
        completed_at?: string | null;
        updated_at?: string;
      }>;
      challenge_user_badges: Table<{
        user_id: string;
        badge_id: string;
        earned_at: string;
      }, {
        user_id: string;
        badge_id: string;
        earned_at?: string;
      }>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

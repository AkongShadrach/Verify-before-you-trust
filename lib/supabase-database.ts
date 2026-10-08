export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      account_status_changes: {
        Row: {
          actor_id: string
          created_at: string
          id: string
          new_status: string
          previous_status: string | null
          reason: string | null
          target_user_id: string
        }
        Insert: {
          actor_id: string
          created_at?: string
          id?: string
          new_status: string
          previous_status?: string | null
          reason?: string | null
          target_user_id: string
        }
        Update: {
          actor_id?: string
          created_at?: string
          id?: string
          new_status?: string
          previous_status?: string | null
          reason?: string | null
          target_user_id?: string
        }
        Relationships: []
      }
      admin_role_changes: {
        Row: {
          actor_id: string
          created_at: string
          id: string
          new_role: string
          old_role: string
          target_user_id: string
        }
        Insert: {
          actor_id: string
          created_at?: string
          id?: string
          new_role: string
          old_role: string
          target_user_id: string
        }
        Update: {
          actor_id?: string
          created_at?: string
          id?: string
          new_role?: string
          old_role?: string
          target_user_id?: string
        }
        Relationships: []
      }
      ai_conversations: {
        Row: {
          created_at: string
          id: string
          title: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_messages: {
        Row: {
          conversation_id: string
          created_at: string
          id: string
          message: string
          role: string
        }
        Insert: {
          conversation_id: string
          created_at?: string
          id?: string
          message: string
          role: string
        }
        Update: {
          conversation_id?: string
          created_at?: string
          id?: string
          message?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      assessment_answers: {
        Row: {
          answer: string | null
          assessment_id: string
          created_at: string
          explanation_viewed: boolean
          id: string
          question_id: string
        }
        Insert: {
          answer?: string | null
          assessment_id: string
          created_at?: string
          explanation_viewed?: boolean
          id?: string
          question_id: string
        }
        Update: {
          answer?: string | null
          assessment_id?: string
          created_at?: string
          explanation_viewed?: boolean
          id?: string
          question_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessment_answers_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "security_assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "security_assessment_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      assessment_question_skills: {
        Row: {
          assessment_question_id: string
          skill_id: string
          sort_order: number
        }
        Insert: {
          assessment_question_id: string
          skill_id: string
          sort_order?: number
        }
        Update: {
          assessment_question_id?: string
          skill_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "assessment_question_skills_assessment_question_id_fkey"
            columns: ["assessment_question_id"]
            isOneToOne: false
            referencedRelation: "security_assessment_questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_question_skills_skill_id_fkey"
            columns: ["skill_id"]
            isOneToOne: false
            referencedRelation: "security_skills"
            referencedColumns: ["id"]
          },
        ]
      }
      challenge_answers: {
        Row: {
          answered_at: string
          attempt_id: string
          id: string
          is_correct: boolean | null
          selected_choice_index: number
          user_id: string
          xp_earned: number
        }
        Insert: {
          answered_at?: string
          attempt_id: string
          id?: string
          is_correct?: boolean | null
          selected_choice_index: number
          user_id: string
          xp_earned?: number
        }
        Update: {
          answered_at?: string
          attempt_id?: string
          id?: string
          is_correct?: boolean | null
          selected_choice_index?: number
          user_id?: string
          xp_earned?: number
        }
        Relationships: [
          {
            foreignKeyName: "challenge_answers_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: true
            referencedRelation: "challenge_attempts"
            referencedColumns: ["id"]
          },
        ]
      }
      challenge_attempts: {
        Row: {
          challenge_id: string
          completed_at: string | null
          id: string
          is_correct: boolean | null
          score_percent: number | null
          selected_choice_index: number | null
          started_at: string
          status: string
          user_id: string
          xp_earned: number
        }
        Insert: {
          challenge_id: string
          completed_at?: string | null
          id?: string
          is_correct?: boolean | null
          score_percent?: number | null
          selected_choice_index?: number | null
          started_at?: string
          status?: string
          user_id: string
          xp_earned?: number
        }
        Update: {
          challenge_id?: string
          completed_at?: string | null
          id?: string
          is_correct?: boolean | null
          score_percent?: number | null
          selected_choice_index?: number | null
          started_at?: string
          status?: string
          user_id?: string
          xp_earned?: number
        }
        Relationships: [
          {
            foreignKeyName: "challenge_attempts_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "challenge_definitions"
            referencedColumns: ["id"]
          },
        ]
      }
      challenge_badges: {
        Row: {
          active: boolean
          category: string
          created_at: string
          description: string
          icon: string
          id: string
          name: string
          requirement: Json
          slug: string
          sort_order: number
          xp_reward: number
        }
        Insert: {
          active?: boolean
          category?: string
          created_at?: string
          description: string
          icon?: string
          id?: string
          name: string
          requirement?: Json
          slug: string
          sort_order?: number
          xp_reward?: number
        }
        Update: {
          active?: boolean
          category?: string
          created_at?: string
          description?: string
          icon?: string
          id?: string
          name?: string
          requirement?: Json
          slug?: string
          sort_order?: number
          xp_reward?: number
        }
        Relationships: []
      }
      challenge_campaigns: {
        Row: {
          active: boolean
          completion_badge_id: string | null
          completion_xp: number
          cover_icon: string
          created_at: string
          description: string | null
          difficulty: string
          id: string
          region: string
          slug: string
          sort_order: number
          subtitle: string | null
          theme: string | null
          title: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          completion_badge_id?: string | null
          completion_xp?: number
          cover_icon?: string
          created_at?: string
          description?: string | null
          difficulty?: string
          id?: string
          region?: string
          slug: string
          sort_order?: number
          subtitle?: string | null
          theme?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          completion_badge_id?: string | null
          completion_xp?: number
          cover_icon?: string
          created_at?: string
          description?: string | null
          difficulty?: string
          id?: string
          region?: string
          slug?: string
          sort_order?: number
          subtitle?: string | null
          theme?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "challenge_campaigns_completion_badge_id_fkey"
            columns: ["completion_badge_id"]
            isOneToOne: false
            referencedRelation: "challenge_badges"
            referencedColumns: ["id"]
          },
        ]
      }
      challenge_definitions: {
        Row: {
          active: boolean
          base_xp: number
          bonus_xp: number
          challenge_type: string
          correct_choice_index: number
          created_at: string
          description: string | null
          difficulty: string
          explanation: string
          id: string
          mission_id: string | null
          mission_order: number
          options: Json
          region: string | null
          scenario_id: string | null
          scenario_text: string
          scenario_variant_id: string | null
          security_area_id: string | null
          security_skill_id: string | null
          security_topic_id: string | null
          slug: string
          sort_order: number
          time_limit_seconds: number | null
          title: string
          updated_at: string
          warning_signs: Json | null
        }
        Insert: {
          active?: boolean
          base_xp?: number
          bonus_xp?: number
          challenge_type: string
          correct_choice_index: number
          created_at?: string
          description?: string | null
          difficulty?: string
          explanation: string
          id?: string
          mission_id?: string | null
          mission_order?: number
          options: Json
          region?: string | null
          scenario_id?: string | null
          scenario_text: string
          scenario_variant_id?: string | null
          security_area_id?: string | null
          security_skill_id?: string | null
          security_topic_id?: string | null
          slug: string
          sort_order?: number
          time_limit_seconds?: number | null
          title: string
          updated_at?: string
          warning_signs?: Json | null
        }
        Update: {
          active?: boolean
          base_xp?: number
          bonus_xp?: number
          challenge_type?: string
          correct_choice_index?: number
          created_at?: string
          description?: string | null
          difficulty?: string
          explanation?: string
          id?: string
          mission_id?: string | null
          mission_order?: number
          options?: Json
          region?: string | null
          scenario_id?: string | null
          scenario_text?: string
          scenario_variant_id?: string | null
          security_area_id?: string | null
          security_skill_id?: string | null
          security_topic_id?: string | null
          slug?: string
          sort_order?: number
          time_limit_seconds?: number | null
          title?: string
          updated_at?: string
          warning_signs?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "challenge_definitions_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "challenge_missions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "challenge_definitions_scenario_id_fkey"
            columns: ["scenario_id"]
            isOneToOne: false
            referencedRelation: "simulation_scenarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "challenge_definitions_scenario_variant_id_fkey"
            columns: ["scenario_variant_id"]
            isOneToOne: false
            referencedRelation: "challenge_scenario_variants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "challenge_definitions_security_area_id_fkey"
            columns: ["security_area_id"]
            isOneToOne: false
            referencedRelation: "security_areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "challenge_definitions_security_skill_id_fkey"
            columns: ["security_skill_id"]
            isOneToOne: false
            referencedRelation: "security_skills"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "challenge_definitions_security_topic_id_fkey"
            columns: ["security_topic_id"]
            isOneToOne: false
            referencedRelation: "security_topics"
            referencedColumns: ["id"]
          },
        ]
      }
      challenge_mission_progress: {
        Row: {
          completed_at: string | null
          completed_challenges: number
          mission_id: string
          started_at: string | null
          status: string
          total_challenges: number
          updated_at: string
          user_id: string
          xp_earned: number
        }
        Insert: {
          completed_at?: string | null
          completed_challenges?: number
          mission_id: string
          started_at?: string | null
          status?: string
          total_challenges?: number
          updated_at?: string
          user_id: string
          xp_earned?: number
        }
        Update: {
          completed_at?: string | null
          completed_challenges?: number
          mission_id?: string
          started_at?: string | null
          status?: string
          total_challenges?: number
          updated_at?: string
          user_id?: string
          xp_earned?: number
        }
        Relationships: [
          {
            foreignKeyName: "challenge_mission_progress_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "challenge_missions"
            referencedColumns: ["id"]
          },
        ]
      }
      challenge_missions: {
        Row: {
          active: boolean
          briefing: string | null
          campaign_id: string
          challenge_count: number
          completion_badge_id: string | null
          completion_xp: number
          created_at: string
          difficulty: string
          id: string
          mission_number: number
          objective: string | null
          security_area_id: string | null
          slug: string
          sort_order: number
          title: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          briefing?: string | null
          campaign_id: string
          challenge_count?: number
          completion_badge_id?: string | null
          completion_xp?: number
          created_at?: string
          difficulty?: string
          id?: string
          mission_number: number
          objective?: string | null
          security_area_id?: string | null
          slug: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          briefing?: string | null
          campaign_id?: string
          challenge_count?: number
          completion_badge_id?: string | null
          completion_xp?: number
          created_at?: string
          difficulty?: string
          id?: string
          mission_number?: number
          objective?: string | null
          security_area_id?: string | null
          slug?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "challenge_missions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "challenge_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "challenge_missions_completion_badge_id_fkey"
            columns: ["completion_badge_id"]
            isOneToOne: false
            referencedRelation: "challenge_badges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "challenge_missions_security_area_id_fkey"
            columns: ["security_area_id"]
            isOneToOne: false
            referencedRelation: "security_areas"
            referencedColumns: ["id"]
          },
        ]
      }
      challenge_scenario_families: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          id: string
          name: string
          primary_channels: Json
          region_scope: string
          security_area_id: string | null
          security_skill_id: string | null
          security_topic_id: string | null
          slug: string
          sort_order: number
          threat_type: string | null
          updated_at: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          name: string
          primary_channels?: Json
          region_scope?: string
          security_area_id?: string | null
          security_skill_id?: string | null
          security_topic_id?: string | null
          slug: string
          sort_order?: number
          threat_type?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          primary_channels?: Json
          region_scope?: string
          security_area_id?: string | null
          security_skill_id?: string | null
          security_topic_id?: string | null
          slug?: string
          sort_order?: number
          threat_type?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "challenge_scenario_families_security_area_id_fkey"
            columns: ["security_area_id"]
            isOneToOne: false
            referencedRelation: "security_areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "challenge_scenario_families_security_skill_id_fkey"
            columns: ["security_skill_id"]
            isOneToOne: false
            referencedRelation: "security_skills"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "challenge_scenario_families_security_topic_id_fkey"
            columns: ["security_topic_id"]
            isOneToOne: false
            referencedRelation: "security_topics"
            referencedColumns: ["id"]
          },
        ]
      }
      challenge_scenario_variants: {
        Row: {
          active: boolean
          canonical_scenario_id: string | null
          channel: string | null
          content_version: number
          context: string | null
          created_at: string
          difficulty: string
          family_id: string
          id: string
          last_reviewed_at: string | null
          learning_objective: string | null
          region: string
          slug: string
          sort_order: number
          title: string
          updated_at: string
          warning_signs: Json
        }
        Insert: {
          active?: boolean
          canonical_scenario_id?: string | null
          channel?: string | null
          content_version?: number
          context?: string | null
          created_at?: string
          difficulty?: string
          family_id: string
          id?: string
          last_reviewed_at?: string | null
          learning_objective?: string | null
          region?: string
          slug: string
          sort_order?: number
          title: string
          updated_at?: string
          warning_signs?: Json
        }
        Update: {
          active?: boolean
          canonical_scenario_id?: string | null
          channel?: string | null
          content_version?: number
          context?: string | null
          created_at?: string
          difficulty?: string
          family_id?: string
          id?: string
          last_reviewed_at?: string | null
          learning_objective?: string | null
          region?: string
          slug?: string
          sort_order?: number
          title?: string
          updated_at?: string
          warning_signs?: Json
        }
        Relationships: [
          {
            foreignKeyName: "challenge_scenario_variants_canonical_scenario_id_fkey"
            columns: ["canonical_scenario_id"]
            isOneToOne: false
            referencedRelation: "simulation_scenarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "challenge_scenario_variants_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "challenge_scenario_families"
            referencedColumns: ["id"]
          },
        ]
      }
      challenge_user_badges: {
        Row: {
          badge_id: string
          earned_at: string
          user_id: string
        }
        Insert: {
          badge_id: string
          earned_at?: string
          user_id: string
        }
        Update: {
          badge_id?: string
          earned_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "challenge_user_badges_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "challenge_badges"
            referencedColumns: ["id"]
          },
        ]
      }
      challenge_user_stats: {
        Row: {
          accuracy_percent: number
          best_streak: number
          correct_attempts: number
          current_streak: number
          last_challenge_at: string | null
          level: number
          total_attempts: number
          total_xp: number
          updated_at: string
          user_id: string
        }
        Insert: {
          accuracy_percent?: number
          best_streak?: number
          correct_attempts?: number
          current_streak?: number
          last_challenge_at?: string | null
          level?: number
          total_attempts?: number
          total_xp?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          accuracy_percent?: number
          best_streak?: number
          correct_attempts?: number
          current_streak?: number
          last_challenge_at?: string | null
          level?: number
          total_attempts?: number
          total_xp?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      community_public_profiles_cache: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          username: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id: string
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          username?: string | null
        }
        Relationships: []
      }
      consultation_requests: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          request_ip: unknown
          service: string
          status: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          request_ip?: unknown
          service: string
          status?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          request_ip?: unknown
          service?: string
          status?: string
          user_id?: string | null
        }
        Relationships: []
      }
      emerging_threats: {
        Row: {
          category: string
          content: string
          created_at: string
          id: string
          published: boolean
          slug: string
          status: string
          summary: string
          title: string
          updated_at: string
          verification_guidance: string
        }
        Insert: {
          category: string
          content: string
          created_at?: string
          id?: string
          published?: boolean
          slug: string
          status?: string
          summary: string
          title: string
          updated_at?: string
          verification_guidance: string
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          id?: string
          published?: boolean
          slug?: string
          status?: string
          summary?: string
          title?: string
          updated_at?: string
          verification_guidance?: string
        }
        Relationships: []
      }
      forum_moderation_actions: {
        Row: {
          action: string
          actor_id: string
          created_at: string
          id: string
          new_status: string | null
          previous_status: string | null
          reason: string | null
          reply_id: string | null
          report_id: string | null
          topic_id: string | null
        }
        Insert: {
          action: string
          actor_id: string
          created_at?: string
          id?: string
          new_status?: string | null
          previous_status?: string | null
          reason?: string | null
          reply_id?: string | null
          report_id?: string | null
          topic_id?: string | null
        }
        Update: {
          action?: string
          actor_id?: string
          created_at?: string
          id?: string
          new_status?: string | null
          previous_status?: string | null
          reason?: string | null
          reply_id?: string | null
          report_id?: string | null
          topic_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "forum_moderation_actions_reply_id_fkey"
            columns: ["reply_id"]
            isOneToOne: false
            referencedRelation: "forum_replies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_moderation_actions_report_id_fkey"
            columns: ["report_id"]
            isOneToOne: false
            referencedRelation: "forum_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_moderation_actions_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "forum_topics"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_replies: {
        Row: {
          author_id: string
          content: string
          created_at: string
          id: string
          status: string
          topic_id: string
          updated_at: string
        }
        Insert: {
          author_id: string
          content: string
          created_at?: string
          id?: string
          status?: string
          topic_id: string
          updated_at?: string
        }
        Update: {
          author_id?: string
          content?: string
          created_at?: string
          id?: string
          status?: string
          topic_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_replies_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "forum_topics"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_reply_reactions: {
        Row: {
          created_at: string
          reaction: string
          reply_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          reaction?: string
          reply_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          reaction?: string
          reply_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_reply_reactions_reply_id_fkey"
            columns: ["reply_id"]
            isOneToOne: false
            referencedRelation: "forum_replies"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_reports: {
        Row: {
          created_at: string
          details: string | null
          id: string
          reason: string
          reply_id: string | null
          reporter_id: string
          status: string
          topic_id: string | null
        }
        Insert: {
          created_at?: string
          details?: string | null
          id?: string
          reason: string
          reply_id?: string | null
          reporter_id: string
          status?: string
          topic_id?: string | null
        }
        Update: {
          created_at?: string
          details?: string | null
          id?: string
          reason?: string
          reply_id?: string | null
          reporter_id?: string
          status?: string
          topic_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "forum_reports_reply_id_fkey"
            columns: ["reply_id"]
            isOneToOne: false
            referencedRelation: "forum_replies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_reports_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "forum_topics"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_topic_reactions: {
        Row: {
          created_at: string
          reaction: string
          topic_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          reaction?: string
          topic_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          reaction?: string
          topic_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_topic_reactions_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "forum_topics"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_topics: {
        Row: {
          author_id: string
          category: string
          content: string
          created_at: string
          excerpt: string | null
          id: string
          is_pinned: boolean
          status: string
          title: string
          updated_at: string
          view_count: number
        }
        Insert: {
          author_id: string
          category: string
          content: string
          created_at?: string
          excerpt?: string | null
          id?: string
          is_pinned?: boolean
          status?: string
          title: string
          updated_at?: string
          view_count?: number
        }
        Update: {
          author_id?: string
          category?: string
          content?: string
          created_at?: string
          excerpt?: string | null
          id?: string
          is_pinned?: boolean
          status?: string
          title?: string
          updated_at?: string
          view_count?: number
        }
        Relationships: []
      }
      incident_cases: {
        Row: {
          case_reference: string
          category: string | null
          created_at: string
          description: string | null
          evidence_notes: string | null
          id: string
          immediate_actions: Json
          incident_date: string | null
          incident_type: string | null
          recovery_actions: Json
          severity: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          case_reference: string
          category?: string | null
          created_at?: string
          description?: string | null
          evidence_notes?: string | null
          id?: string
          immediate_actions?: Json
          incident_date?: string | null
          incident_type?: string | null
          recovery_actions?: Json
          severity?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          case_reference?: string
          category?: string | null
          created_at?: string
          description?: string | null
          evidence_notes?: string | null
          id?: string
          immediate_actions?: Json
          incident_date?: string | null
          incident_type?: string | null
          recovery_actions?: Json
          severity?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      incident_events: {
        Row: {
          case_id: string
          created_at: string
          event_time: string
          event_type: string | null
          evidence_reference: string | null
          id: string
          notes: string | null
        }
        Insert: {
          case_id: string
          created_at?: string
          event_time?: string
          event_type?: string | null
          evidence_reference?: string | null
          id?: string
          notes?: string | null
        }
        Update: {
          case_id?: string
          created_at?: string
          event_time?: string
          event_type?: string | null
          evidence_reference?: string | null
          id?: string
          notes?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "incident_events_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "incident_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      incident_knowledge_links: {
        Row: {
          article_id: string
          incident_id: string
          relationship: string
          sort_order: number
        }
        Insert: {
          article_id: string
          incident_id: string
          relationship?: string
          sort_order?: number
        }
        Update: {
          article_id?: string
          incident_id?: string
          relationship?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "incident_knowledge_links_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "knowledge_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incident_knowledge_links_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      incident_response_guides: {
        Row: {
          active: boolean
          created_at: string
          description: string
          escalation_guidance: Json
          evidence_guidance: Json
          id: string
          immediate_actions: Json
          incident_type: string
          recovery_actions: Json
          severity: string
          slug: string
          sort_order: number
          title: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          description: string
          escalation_guidance?: Json
          evidence_guidance?: Json
          id?: string
          immediate_actions?: Json
          incident_type: string
          recovery_actions?: Json
          severity: string
          slug: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string
          escalation_guidance?: Json
          evidence_guidance?: Json
          id?: string
          immediate_actions?: Json
          incident_type?: string
          recovery_actions?: Json
          severity?: string
          slug?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      incident_submissions: {
        Row: {
          actions_taken: string | null
          amount_currency: string | null
          amount_involved: number | null
          archived_at: string | null
          category: string
          consent_to_anonymized_publication: boolean
          consent_to_follow_up: boolean
          country: string | null
          evidence_available: boolean
          evidence_description: string | null
          id: string
          incident_date: string | null
          published_incident_id: string | null
          reporter_email: string | null
          reporter_name: string | null
          reporter_phone: string | null
          reviewed_at: string | null
          reviewer_notes: string | null
          state_region: string | null
          status: string
          submitted_at: string
          updated_at: string
          warning_signs: string | null
          what_happened: string
          what_happened_after: string | null
        }
        Insert: {
          actions_taken?: string | null
          amount_currency?: string | null
          amount_involved?: number | null
          archived_at?: string | null
          category: string
          consent_to_anonymized_publication?: boolean
          consent_to_follow_up?: boolean
          country?: string | null
          evidence_available?: boolean
          evidence_description?: string | null
          id?: string
          incident_date?: string | null
          published_incident_id?: string | null
          reporter_email?: string | null
          reporter_name?: string | null
          reporter_phone?: string | null
          reviewed_at?: string | null
          reviewer_notes?: string | null
          state_region?: string | null
          status?: string
          submitted_at?: string
          updated_at?: string
          warning_signs?: string | null
          what_happened: string
          what_happened_after?: string | null
        }
        Update: {
          actions_taken?: string | null
          amount_currency?: string | null
          amount_involved?: number | null
          archived_at?: string | null
          category?: string
          consent_to_anonymized_publication?: boolean
          consent_to_follow_up?: boolean
          country?: string | null
          evidence_available?: boolean
          evidence_description?: string | null
          id?: string
          incident_date?: string | null
          published_incident_id?: string | null
          reporter_email?: string | null
          reporter_name?: string | null
          reporter_phone?: string | null
          reviewed_at?: string | null
          reviewer_notes?: string | null
          state_region?: string | null
          status?: string
          submitted_at?: string
          updated_at?: string
          warning_signs?: string | null
          what_happened?: string
          what_happened_after?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "incident_submissions_published_incident_id_fkey"
            columns: ["published_incident_id"]
            isOneToOne: false
            referencedRelation: "incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      incidents: {
        Row: {
          archived_at: string | null
          attack_chain: Json
          attack_chain_intro: string | null
          case_intro: string | null
          category: string
          closing_message: string | null
          closing_title: string | null
          confirmed_facts: Json
          country: string
          created_at: string
          date_reported: string | null
          emergency_steps: Json
          hypotheses: Json
          id: string
          incident_date: string | null
          incident_date_label: string | null
          lessons: Json
          published: boolean
          red_flags_intro: string | null
          related_learning: Json
          related_tools: Json
          response_steps: Json
          severity: string
          slug: string
          source_notes: Json
          source_urls: Json
          status: string
          subtitle: string | null
          summary: string
          timeline: Json
          timeline_intro: string | null
          title: string
          unknowns: Json
          updated_at: string
          victim_actions: Json
          warning_signs: Json
        }
        Insert: {
          archived_at?: string | null
          attack_chain?: Json
          attack_chain_intro?: string | null
          case_intro?: string | null
          category: string
          closing_message?: string | null
          closing_title?: string | null
          confirmed_facts?: Json
          country?: string
          created_at?: string
          date_reported?: string | null
          emergency_steps?: Json
          hypotheses?: Json
          id: string
          incident_date?: string | null
          incident_date_label?: string | null
          lessons?: Json
          published?: boolean
          red_flags_intro?: string | null
          related_learning?: Json
          related_tools?: Json
          response_steps?: Json
          severity?: string
          slug: string
          source_notes?: Json
          source_urls?: Json
          status?: string
          subtitle?: string | null
          summary: string
          timeline?: Json
          timeline_intro?: string | null
          title: string
          unknowns?: Json
          updated_at?: string
          victim_actions?: Json
          warning_signs?: Json
        }
        Update: {
          archived_at?: string | null
          attack_chain?: Json
          attack_chain_intro?: string | null
          case_intro?: string | null
          category?: string
          closing_message?: string | null
          closing_title?: string | null
          confirmed_facts?: Json
          country?: string
          created_at?: string
          date_reported?: string | null
          emergency_steps?: Json
          hypotheses?: Json
          id?: string
          incident_date?: string | null
          incident_date_label?: string | null
          lessons?: Json
          published?: boolean
          red_flags_intro?: string | null
          related_learning?: Json
          related_tools?: Json
          response_steps?: Json
          severity?: string
          slug?: string
          source_notes?: Json
          source_urls?: Json
          status?: string
          subtitle?: string | null
          summary?: string
          timeline?: Json
          timeline_intro?: string | null
          title?: string
          unknowns?: Json
          updated_at?: string
          victim_actions?: Json
          warning_signs?: Json
        }
        Relationships: []
      }
      knowledge_article_skills: {
        Row: {
          article_id: string
          skill_id: string
          sort_order: number
        }
        Insert: {
          article_id: string
          skill_id: string
          sort_order?: number
        }
        Update: {
          article_id?: string
          skill_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_article_skills_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "knowledge_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "knowledge_article_skills_skill_id_fkey"
            columns: ["skill_id"]
            isOneToOne: false
            referencedRelation: "security_skills"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_articles: {
        Row: {
          category: string
          content: string
          created_at: string
          id: string
          knowledge_path: string
          locale: string
          published: boolean
          security_area_id: string | null
          security_topic_id: string | null
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          category: string
          content: string
          created_at?: string
          id?: string
          knowledge_path?: string
          locale?: string
          published?: boolean
          security_area_id?: string | null
          security_topic_id?: string | null
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          id?: string
          knowledge_path?: string
          locale?: string
          published?: boolean
          security_area_id?: string | null
          security_topic_id?: string | null
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_articles_security_area_id_fkey"
            columns: ["security_area_id"]
            isOneToOne: false
            referencedRelation: "security_areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "knowledge_articles_security_topic_id_fkey"
            columns: ["security_topic_id"]
            isOneToOne: false
            referencedRelation: "security_topics"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_assessment_links: {
        Row: {
          article_id: string
          assessment_question_id: string
          sort_order: number
        }
        Insert: {
          article_id: string
          assessment_question_id: string
          sort_order?: number
        }
        Update: {
          article_id?: string
          assessment_question_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_assessment_links_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "knowledge_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "knowledge_assessment_links_assessment_question_id_fkey"
            columns: ["assessment_question_id"]
            isOneToOne: false
            referencedRelation: "security_assessment_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_incident_links: {
        Row: {
          article_id: string
          incident_id: string
          sort_order: number
        }
        Insert: {
          article_id: string
          incident_id: string
          sort_order?: number
        }
        Update: {
          article_id?: string
          incident_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_incident_links_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "knowledge_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "knowledge_incident_links_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_simulation_links: {
        Row: {
          article_id: string
          simulation_id: string
          sort_order: number
        }
        Insert: {
          article_id: string
          simulation_id: string
          sort_order?: number
        }
        Update: {
          article_id?: string
          simulation_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_simulation_links_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "knowledge_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "knowledge_simulation_links_simulation_id_fkey"
            columns: ["simulation_id"]
            isOneToOne: false
            referencedRelation: "simulation_scenarios"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          account_status: string
          account_status_changed_at: string | null
          account_status_changed_by: string | null
          account_status_reason: string | null
          account_status_updated_at: string | null
          account_status_updated_by: string | null
          avatar_url: string | null
          created_at: string
          deletion_requested_at: string | null
          display_name: string | null
          id: string
          preferences: Json
          role: string
          updated_at: string
          username: string | null
        }
        Insert: {
          account_status?: string
          account_status_changed_at?: string | null
          account_status_changed_by?: string | null
          account_status_reason?: string | null
          account_status_updated_at?: string | null
          account_status_updated_by?: string | null
          avatar_url?: string | null
          created_at?: string
          deletion_requested_at?: string | null
          display_name?: string | null
          id: string
          preferences?: Json
          role?: string
          updated_at?: string
          username?: string | null
        }
        Update: {
          account_status?: string
          account_status_changed_at?: string | null
          account_status_changed_by?: string | null
          account_status_reason?: string | null
          account_status_updated_at?: string | null
          account_status_updated_by?: string | null
          avatar_url?: string | null
          created_at?: string
          deletion_requested_at?: string | null
          display_name?: string | null
          id?: string
          preferences?: Json
          role?: string
          updated_at?: string
          username?: string | null
        }
        Relationships: []
      }
      root_administrators: {
        Row: {
          created_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      scam_analyses: {
        Row: {
          channel: string | null
          confidence: string | null
          created_at: string
          id: string
          input_type: string | null
          normalized_indicators: Json
          recommendations: Json
          recommended_actions: Json
          red_flags: Json
          risk_level: string | null
          sanitized_text: string | null
          session_id: string | null
          user_id: string | null
        }
        Insert: {
          channel?: string | null
          confidence?: string | null
          created_at?: string
          id?: string
          input_type?: string | null
          normalized_indicators?: Json
          recommendations?: Json
          recommended_actions?: Json
          red_flags?: Json
          risk_level?: string | null
          sanitized_text?: string | null
          session_id?: string | null
          user_id?: string | null
        }
        Update: {
          channel?: string | null
          confidence?: string | null
          created_at?: string
          id?: string
          input_type?: string | null
          normalized_indicators?: Json
          recommendations?: Json
          recommended_actions?: Json
          red_flags?: Json
          risk_level?: string | null
          sanitized_text?: string | null
          session_id?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      scam_analyzer_rules: {
        Row: {
          active: boolean
          category: string
          created_at: string
          explanation: string
          id: string
          recommended_actions: Json
          red_flags: Json
          region: string
          risk_level: string
          slug: string
          sort_order: number
          title: string
          trigger_terms: Json
          updated_at: string
        }
        Insert: {
          active?: boolean
          category: string
          created_at?: string
          explanation: string
          id?: string
          recommended_actions?: Json
          red_flags?: Json
          region?: string
          risk_level: string
          slug: string
          sort_order?: number
          title: string
          trigger_terms?: Json
          updated_at?: string
        }
        Update: {
          active?: boolean
          category?: string
          created_at?: string
          explanation?: string
          id?: string
          recommended_actions?: Json
          red_flags?: Json
          region?: string
          risk_level?: string
          slug?: string
          sort_order?: number
          title?: string
          trigger_terms?: Json
          updated_at?: string
        }
        Relationships: []
      }
      security_activity: {
        Row: {
          created_at: string
          event_label: string
          event_type: string
          id: string
          metadata: Json
          user_id: string
        }
        Insert: {
          created_at?: string
          event_label: string
          event_type: string
          id?: string
          metadata?: Json
          user_id: string
        }
        Update: {
          created_at?: string
          event_label?: string
          event_type?: string
          id?: string
          metadata?: Json
          user_id?: string
        }
        Relationships: []
      }
      security_areas: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          icon: string | null
          id: string
          name: string
          slug: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          name: string
          slug: string
          sort_order: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      security_assessment_questions: {
        Row: {
          active: boolean
          category: string
          created_at: string
          help_text: string | null
          id: string
          not_applicable_allowed: boolean
          question: string
          security_area_id: string | null
          security_topic_id: string | null
          slug: string
          sort_order: number
        }
        Insert: {
          active?: boolean
          category: string
          created_at?: string
          help_text?: string | null
          id?: string
          not_applicable_allowed?: boolean
          question: string
          security_area_id?: string | null
          security_topic_id?: string | null
          slug: string
          sort_order?: number
        }
        Update: {
          active?: boolean
          category?: string
          created_at?: string
          help_text?: string | null
          id?: string
          not_applicable_allowed?: boolean
          question?: string
          security_area_id?: string | null
          security_topic_id?: string | null
          slug?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "security_assessment_questions_security_area_id_fkey"
            columns: ["security_area_id"]
            isOneToOne: false
            referencedRelation: "security_areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "security_assessment_questions_security_topic_id_fkey"
            columns: ["security_topic_id"]
            isOneToOne: false
            referencedRelation: "security_topics"
            referencedColumns: ["id"]
          },
        ]
      }
      security_assessments: {
        Row: {
          assessment_scope: string
          completed_at: string
          created_at: string
          id: string
          risk_level: string | null
          score: number | null
          security_area_id: string | null
          user_id: string
        }
        Insert: {
          assessment_scope?: string
          completed_at?: string
          created_at?: string
          id?: string
          risk_level?: string | null
          score?: number | null
          security_area_id?: string | null
          user_id: string
        }
        Update: {
          assessment_scope?: string
          completed_at?: string
          created_at?: string
          id?: string
          risk_level?: string | null
          score?: number | null
          security_area_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "security_assessments_security_area_id_fkey"
            columns: ["security_area_id"]
            isOneToOne: false
            referencedRelation: "security_areas"
            referencedColumns: ["id"]
          },
        ]
      }
      security_checklists: {
        Row: {
          active: boolean
          category: string
          created_at: string
          id: string
          slug: string
          steps: Json
          title: string
        }
        Insert: {
          active?: boolean
          category: string
          created_at?: string
          id?: string
          slug: string
          steps?: Json
          title: string
        }
        Update: {
          active?: boolean
          category?: string
          created_at?: string
          id?: string
          slug?: string
          steps?: Json
          title?: string
        }
        Relationships: []
      }
      security_skills: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          id: string
          name: string
          slug: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          name: string
          slug: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      security_topics: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          id: string
          name: string
          security_area_id: string
          slug: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          name: string
          security_area_id: string
          slug: string
          sort_order: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          security_area_id?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "security_topics_security_area_id_fkey"
            columns: ["security_area_id"]
            isOneToOne: false
            referencedRelation: "security_areas"
            referencedColumns: ["id"]
          },
        ]
      }
      simulation_answers: {
        Row: {
          attempt_id: string
          choice_index: number | null
          created_at: string
          id: string
          points: number | null
          scenario_id: string
        }
        Insert: {
          attempt_id: string
          choice_index?: number | null
          created_at?: string
          id?: string
          points?: number | null
          scenario_id: string
        }
        Update: {
          attempt_id?: string
          choice_index?: number | null
          created_at?: string
          id?: string
          points?: number | null
          scenario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "simulation_answers_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "latest_simulation_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "simulation_answers_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "simulation_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "simulation_answers_scenario_id_fkey"
            columns: ["scenario_id"]
            isOneToOne: false
            referencedRelation: "simulation_scenarios"
            referencedColumns: ["id"]
          },
        ]
      }
      simulation_attempts: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          learning_module_slug: string | null
          score: number | null
          user_id: string
        }
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          learning_module_slug?: string | null
          score?: number | null
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          learning_module_slug?: string | null
          score?: number | null
          user_id?: string
        }
        Relationships: []
      }
      simulation_scenario_skills: {
        Row: {
          simulation_scenario_id: string
          skill_id: string
          sort_order: number
        }
        Insert: {
          simulation_scenario_id: string
          skill_id: string
          sort_order?: number
        }
        Update: {
          simulation_scenario_id?: string
          skill_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "simulation_scenario_skills_simulation_scenario_id_fkey"
            columns: ["simulation_scenario_id"]
            isOneToOne: false
            referencedRelation: "simulation_scenarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "simulation_scenario_skills_skill_id_fkey"
            columns: ["skill_id"]
            isOneToOne: false
            referencedRelation: "security_skills"
            referencedColumns: ["id"]
          },
        ]
      }
      simulation_scenarios: {
        Row: {
          active: boolean
          best_choice_index: number | null
          category: string
          choices: Json
          created_at: string
          difficulty: string
          explanation: string | null
          id: string
          learning_objective: string | null
          practical_category: string | null
          region: string
          scenario_text: string
          security_area_id: string | null
          security_topic_id: string | null
          skills: Json
          slug: string
          sort_order: number
          title: string
          updated_at: string
          warning_signs: Json
        }
        Insert: {
          active?: boolean
          best_choice_index?: number | null
          category: string
          choices?: Json
          created_at?: string
          difficulty?: string
          explanation?: string | null
          id?: string
          learning_objective?: string | null
          practical_category?: string | null
          region?: string
          scenario_text: string
          security_area_id?: string | null
          security_topic_id?: string | null
          skills?: Json
          slug: string
          sort_order?: number
          title: string
          updated_at?: string
          warning_signs?: Json
        }
        Update: {
          active?: boolean
          best_choice_index?: number | null
          category?: string
          choices?: Json
          created_at?: string
          difficulty?: string
          explanation?: string | null
          id?: string
          learning_objective?: string | null
          practical_category?: string | null
          region?: string
          scenario_text?: string
          security_area_id?: string | null
          security_topic_id?: string | null
          skills?: Json
          slug?: string
          sort_order?: number
          title?: string
          updated_at?: string
          warning_signs?: Json
        }
        Relationships: [
          {
            foreignKeyName: "simulation_scenarios_security_area_id_fkey"
            columns: ["security_area_id"]
            isOneToOne: false
            referencedRelation: "security_areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "simulation_scenarios_security_topic_id_fkey"
            columns: ["security_topic_id"]
            isOneToOne: false
            referencedRelation: "security_topics"
            referencedColumns: ["id"]
          },
        ]
      }
      sponsor_inquiries: {
        Row: {
          amount_or_budget: string | null
          archived_at: string | null
          consent: boolean
          created_at: string
          email: string
          full_name: string
          id: string
          intended_support: string
          message: string
          organization: string | null
          phone: string | null
          reviewer_notes: string | null
          status: string
          support_type: string
          updated_at: string
        }
        Insert: {
          amount_or_budget?: string | null
          archived_at?: string | null
          consent?: boolean
          created_at?: string
          email: string
          full_name: string
          id?: string
          intended_support: string
          message: string
          organization?: string | null
          phone?: string | null
          reviewer_notes?: string | null
          status?: string
          support_type: string
          updated_at?: string
        }
        Update: {
          amount_or_budget?: string | null
          archived_at?: string | null
          consent?: boolean
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          intended_support?: string
          message?: string
          organization?: string | null
          phone?: string | null
          reviewer_notes?: string | null
          status?: string
          support_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      team_applications: {
        Row: {
          archived_at: string | null
          availability: string | null
          consent: boolean
          created_at: string
          email: string
          experience: string
          full_name: string
          id: string
          linkedin_url: string | null
          location: string | null
          motivation: string
          phone: string | null
          portfolio_url: string | null
          reviewer_notes: string | null
          role_interest: string
          status: string
          updated_at: string
        }
        Insert: {
          archived_at?: string | null
          availability?: string | null
          consent?: boolean
          created_at?: string
          email: string
          experience: string
          full_name: string
          id?: string
          linkedin_url?: string | null
          location?: string | null
          motivation: string
          phone?: string | null
          portfolio_url?: string | null
          reviewer_notes?: string | null
          role_interest: string
          status?: string
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          availability?: string | null
          consent?: boolean
          created_at?: string
          email?: string
          experience?: string
          full_name?: string
          id?: string
          linkedin_url?: string | null
          location?: string | null
          motivation?: string
          phone?: string | null
          portfolio_url?: string | null
          reviewer_notes?: string | null
          role_interest?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      community_public_profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          display_name: string | null
          id: string | null
          username: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          display_name?: string | null
          id?: string | null
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          display_name?: string | null
          id?: string | null
          username?: string | null
        }
        Relationships: []
      }
      latest_simulation_attempts: {
        Row: {
          completed_at: string | null
          created_at: string | null
          id: string | null
          score: number | null
          user_id: string | null
        }
        Relationships: []
      }
      simulation_attempt_category_scores: {
        Row: {
          attempt_id: string | null
          correct_answers: number | null
          practical_category: string | null
          scenarios_answered: number | null
          score: number | null
          security_area: string | null
        }
        Relationships: [
          {
            foreignKeyName: "simulation_answers_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "latest_simulation_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "simulation_answers_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "simulation_attempts"
            referencedColumns: ["id"]
          },
        ]
      }
      simulation_attempt_skill_scores: {
        Row: {
          attempt_id: string | null
          correct_answers: number | null
          scenarios_answered: number | null
          score: number | null
          skill: string | null
        }
        Relationships: [
          {
            foreignKeyName: "simulation_answers_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "latest_simulation_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "simulation_answers_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "simulation_attempts"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      apply_forum_moderation_action: {
        Args: {
          p_action?: string
          p_new_status?: string
          p_reason?: string
          p_reply_id?: string
          p_report_id?: string
          p_topic_id?: string
        }
        Returns: boolean
      }
      current_user_can_post_in_community: { Args: never; Returns: boolean }
      current_user_can_report_community: { Args: never; Returns: boolean }
      get_admin_statistics: { Args: never; Returns: Json }
      get_public_statistics: { Args: never; Returns: Json }
      increment_forum_topic_view: {
        Args: { p_topic_id: string }
        Returns: number
      }
      increment_forum_topic_view_count: {
        Args: { topic_uuid: string }
        Returns: undefined
      }
      is_root_admin: { Args: never; Returns: boolean }
      is_root_admin_identity: { Args: never; Returns: boolean }
      manage_admin_role: {
        Args: { new_role: string; target_user_id: string }
        Returns: boolean
      }
      moderate_forum_content: {
        Args: {
          p_action?: string
          p_new_status?: string
          p_reason?: string
          p_reply_id?: string
          p_report_id?: string
          p_topic_id?: string
        }
        Returns: Json
      }
      moderate_forum_reply: {
        Args: { p_new_status: string; p_reason?: string; p_reply_id: string }
        Returns: undefined
      }
      moderate_forum_report: {
        Args: { p_new_status: string; p_reason?: string; p_report_id: string }
        Returns: undefined
      }
      moderate_forum_topic: {
        Args: { p_new_status: string; p_reason?: string; p_topic_id: string }
        Returns: undefined
      }
      record_forum_moderation_action: {
        Args: {
          p_action?: string
          p_new_status?: string
          p_previous_status?: string
          p_reason?: string
          p_reply_id?: string
          p_report_id?: string
          p_topic_id?: string
        }
        Returns: string
      }
      record_scam_analysis: {
        Args: {
          p_channel?: string
          p_confidence?: string
          p_input_type?: string
          p_normalized_indicators?: Json
          p_recommendations?: Json
          p_recommended_actions?: Json
          p_red_flags?: Json
          p_risk_level: string
        }
        Returns: string
      }
      root_list_account_status_changes: {
        Args: never
        Returns: {
          actor_id: string
          created_at: string
          id: string
          new_status: string
          previous_status: string
          reason: string
          target_user_id: string
        }[]
      }
      root_list_moderation_actions: {
        Args: never
        Returns: {
          action: string
          actor_display_name: string
          actor_id: string
          actor_username: string
          created_at: string
          id: string
          new_status: string
          previous_status: string
          reason: string
          reply_id: string
          report_id: string
          topic_id: string
        }[]
      }
      root_list_registered_accounts: {
        Args: never
        Returns: {
          account_status: string
          account_status_reason: string
          avatar_url: string
          created_at: string
          display_name: string
          email: string
          email_confirmed_at: string
          id: string
          role: string
          username: string
        }[]
      }
      root_list_role_changes: {
        Args: never
        Returns: {
          actor_id: string
          created_at: string
          id: string
          new_role: string
          old_role: string
          target_user_id: string
        }[]
      }
      root_list_users: {
        Args: never
        Returns: {
          account_status: string
          account_status_reason: string
          avatar_url: string
          created_at: string
          display_name: string
          id: string
          is_root: boolean
          role: string
          username: string
        }[]
      }
      root_publish_incident_submission: {
        Args: { p_submission_id: string }
        Returns: string
      }
      root_set_account_status: {
        Args: { new_status: string; reason?: string; target_user_id: string }
        Returns: boolean
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const

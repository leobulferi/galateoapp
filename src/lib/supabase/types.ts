export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          avatar_url: string | null;
          bio: string | null;
          location: string | null;
          date_preferences: {
            preferred_activities: string[];
            preferred_locations: string[];
            max_distance: number;
          };
          notification_settings: {
            email_notifications: boolean;
            push_notifications: boolean;
            match_notifications: boolean;
            message_notifications: boolean;
          };
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
          location?: string | null;
          date_preferences?: {
            preferred_activities: string[];
            preferred_locations: string[];
            max_distance: number;
          };
          notification_settings?: {
            email_notifications: boolean;
            push_notifications: boolean;
            match_notifications: boolean;
            message_notifications: boolean;
          };
        };
        Update: {
          full_name?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
          location?: string | null;
          date_preferences?: {
            preferred_activities: string[];
            preferred_locations: string[];
            max_distance: number;
          };
          notification_settings?: {
            email_notifications: boolean;
            push_notifications: boolean;
            match_notifications: boolean;
            message_notifications: boolean;
          };
        };
      };
    };
  };
}
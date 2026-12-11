export type Category = { id: string; user_id: string; name: string; color: string; is_default: boolean; position: number };
export type Task = {
  id: string; user_id: string; category_id: string | null; title: string; description: string | null;
  due_date: string; due_time: string | null; is_event: boolean; is_completed: boolean;
  completed_at: string | null; recurrence: "none" | "daily" | "weekly" | "custom";
  recurrence_days: number[]; reminder_at: string | null; reminder_sent: boolean;
  created_at: string; updated_at: string;
};

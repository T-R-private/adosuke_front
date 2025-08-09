import type { Task } from "../types/task";
import { NotificationManager } from "./notification";

export class ReminderScheduler {
  private static instance: ReminderScheduler;
  private intervalId: number | null = null;
  private notificationManager: NotificationManager;
  private sentNotifications: Set<string> = new Set(); // 送信済み通知を記録

  private constructor() {
    this.notificationManager = NotificationManager.getInstance();
  }

  static getInstance(): ReminderScheduler {
    if (!ReminderScheduler.instance) {
      ReminderScheduler.instance = new ReminderScheduler();
    }
    return ReminderScheduler.instance;
  }

  start(): void {
    if (this.intervalId) {
      window.clearInterval(this.intervalId);
    }

    console.log("リマインドスケジューラーを開始しました");

    // 即座に一度チェック
    this.checkReminders();

    // 30秒間隔でチェック（確実に毎分実行されるように）
    this.intervalId = window.setInterval(() => {
      this.checkReminders();
    }, 30000); // 30秒
  }

  stop(): void {
    if (this.intervalId) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
      console.log("リマインドスケジューラーを停止しました");
    }
  }

  private checkReminders(): void {
    const now = new Date();
    const currentTime = this.formatTime(now);

    console.log(`リマインドチェック実行: ${currentTime}`);

    // 1時間ごとに送信済み通知リストをクリア（メモリ使用量を抑制）
    if (now.getMinutes() === 0) {
      this.sentNotifications.clear();
      console.log("送信済み通知リストをクリアしました");
    }

    // 通知設定をチェック
    const notificationSettings = this.getNotificationSettings();
    if (!notificationSettings.enabled) {
      console.log("通知が無効化されています");
      return;
    }

    // タスクを取得
    const tasks = this.getTasks();
    console.log(`取得したタスク数: ${tasks.length}`);

    // 今日のタスクのみをフィルタ
    const todayTasks = this.getTodayTasks(tasks);
    console.log(`今日のタスク数: ${todayTasks.length}`);

    // リマインドをチェック
    todayTasks.forEach((task) => {
      if (task.status === "completed") {
        return; // 完了済みタスクはスキップ
      }

      if (task.reminderTimes && task.reminderTimes.includes(currentTime)) {
        const notificationKey = `${task.id}-${currentTime}`;

        // 既に送信済みかチェック
        if (this.sentNotifications.has(notificationKey)) {
          console.log(`重複通知をスキップ: ${task.title} (${currentTime})`);
          return;
        }

        console.log(`リマインド通知送信: ${task.title} (${currentTime})`);
        this.sentNotifications.add(notificationKey);
        this.sendReminder(task);
      }
    });
  }

  private getNotificationSettings(): { enabled: boolean } {
    try {
      const saved = localStorage.getItem("notificationSettings");
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (error) {
      console.error("通知設定の読み込みエラー:", error);
    }
    return { enabled: false };
  }

  private getTasks(): Task[] {
    try {
      const saved = localStorage.getItem("tasks");
      if (saved) {
        const tasksData = JSON.parse(saved);
        return tasksData.map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt),
          updatedAt: new Date(task.updatedAt),
          completedAt: task.completedAt
            ? new Date(task.completedAt)
            : undefined,
        }));
      }
    } catch (error) {
      console.error("タスクの読み込みエラー:", error);
    }
    return [];
  }

  private getTodayTasks(tasks: Task[]): Task[] {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return tasks.filter((task) => {
      const taskDate = new Date(task.createdAt);
      taskDate.setHours(0, 0, 0, 0);
      return taskDate.getTime() === today.getTime();
    });
  }

  private formatTime(date: Date): string {
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    return `${hours}:${minutes}`;
  }

  private async sendReminder(task: Task): Promise<void> {
    try {
      await this.notificationManager.sendTaskReminder({
        title: task.title,
        status: task.status,
      });
    } catch (error) {
      console.error("通知送信エラー:", error);
    }
  }

  // 手動テスト用
  async testReminders(): Promise<void> {
    console.log("手動リマインドテストを実行");
    // 手動テスト時は重複チェックを一時的に無効化
    const originalSentNotifications = new Set(this.sentNotifications);
    this.sentNotifications.clear();

    this.checkReminders();

    // 元の状態に戻す
    this.sentNotifications = originalSentNotifications;
  }
}

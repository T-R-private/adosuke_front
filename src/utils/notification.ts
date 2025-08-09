import type { Task } from "../types/task";

export class NotificationManager {
  private static instance: NotificationManager;
  private isSupported: boolean;

  private constructor() {
    this.isSupported = "Notification" in window;
  }

  static getInstance(): NotificationManager {
    if (!NotificationManager.instance) {
      NotificationManager.instance = new NotificationManager();
    }
    return NotificationManager.instance;
  }

  isNotificationSupported(): boolean {
    return this.isSupported;
  }

  getPermission(): NotificationPermission {
    if (!this.isSupported) return "denied";
    return Notification.permission;
  }

  async requestPermission(): Promise<boolean> {
    if (!this.isSupported) return false;

    if (Notification.permission === "granted") return true;
    if (Notification.permission === "denied") return false;

    const permission = await Notification.requestPermission();
    return permission === "granted";
  }

  async sendNotification(
    title: string,
    options?: NotificationOptions
  ): Promise<void> {
    if (!this.isSupported || Notification.permission !== "granted") return;

    const notification = new Notification(title, {
      icon: "/favicon.ico",
      badge: "/favicon.ico",
      ...options,
    });

    // 通知を自動的に閉じる（5秒後）
    setTimeout(() => {
      notification.close();
    }, 5000);
  }

  async sendTaskReminder(task: Pick<Task, "title" | "status">): Promise<void> {
    // 完了済みタスクには通知を送信しない
    if (task.status === "completed") {
      return;
    }

    await this.sendNotification(task.title, {
      body: "こちらのタスクは未完了です！",
      tag: "task-reminder",
    });
  }
}

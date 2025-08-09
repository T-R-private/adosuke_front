import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { NotificationManager } from "../utils/notification";
// import { ReminderScheduler } from "../utils/reminderScheduler";
import type { NotificationSettings } from "../types/task";

export const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState<NotificationSettings>({
    enabled: false,
    reminderTimes: [],
    soundEnabled: true,
  });

  const [notificationPermission, setNotificationPermission] =
    useState<NotificationPermission>("default");
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    const notificationManager = NotificationManager.getInstance();
    setIsSupported(notificationManager.isNotificationSupported());
    setNotificationPermission(notificationManager.getPermission());

    // 保存された設定を読み込み
    const savedSettings = localStorage.getItem("notificationSettings");
    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings));
      } catch (error) {
        console.error("設定の読み込みに失敗しました:", error);
      }
    }
  }, []);

  const handleSettingChange = (
    field: keyof NotificationSettings,
    value: any
  ) => {
    const newSettings = {
      ...settings,
      [field]: value,
    };
    setSettings(newSettings);
    localStorage.setItem("notificationSettings", JSON.stringify(newSettings));
  };

  const handleRequestPermission = async () => {
    const notificationManager = NotificationManager.getInstance();
    const granted = await notificationManager.requestPermission();

    if (granted) {
      setNotificationPermission("granted");
      handleSettingChange("enabled", true);
    } else {
      setNotificationPermission("denied");
      handleSettingChange("enabled", false);
    }
  };

  const handleTestNotification = async () => {
    const notificationManager = NotificationManager.getInstance();
    await notificationManager.sendNotification("テスト通知", {
      body: "通知機能が正常に動作しています！",
      tag: "test-notification",
    });
  };

  const handleTestReminder = async () => {
    // TODO: バックエンド実装後にWebSocket経由でテスト通知を送信
    console.log("リマインド機能はバックエンドで実装予定です");
    // const scheduler = ReminderScheduler.getInstance();
    // await scheduler.testReminders();
  };

  const getPermissionStatusText = () => {
    switch (notificationPermission) {
      case "granted":
        return "許可済み";
      case "denied":
        return "拒否済み";
      case "default":
        return "未設定";
      default:
        return "不明";
    }
  };

  const getPermissionStatusColor = () => {
    switch (notificationPermission) {
      case "granted":
        return "success";
      case "denied":
        return "error";
      case "default":
        return "warning";
      default:
        return "default";
    }
  };

  return (
    <div className="settings-page">
      <Header title="設定" showBackButton onBack={() => navigate("/")} />

      <div className="settings-content">
        <Card className="settings-section">
          <h2 className="section-title">🔔 通知設定</h2>

          {!isSupported && (
            <div className="warning-message">
              お使いのブラウザは通知機能をサポートしていません。
            </div>
          )}

          {isSupported && (
            <>
              <div className="setting-item">
                <div className="setting-info">
                  <label className="setting-label">通知権限</label>
                  <span
                    className={`permission-status ${getPermissionStatusColor()}`}
                  >
                    {getPermissionStatusText()}
                  </span>
                </div>
                {notificationPermission === "default" && (
                  <Button variant="primary" onClick={handleRequestPermission}>
                    権限を要求
                  </Button>
                )}
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <label className="setting-label">通知を有効にする</label>
                  <p className="setting-description">
                    タスクのリマインド通知を受け取ります
                  </p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={
                      settings.enabled && notificationPermission === "granted"
                    }
                    disabled={notificationPermission !== "granted"}
                    onChange={(e) =>
                      handleSettingChange("enabled", e.target.checked)
                    }
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <label className="setting-label">通知音を有効にする</label>
                  <p className="setting-description">通知時に音を鳴らします</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.soundEnabled}
                    onChange={(e) =>
                      handleSettingChange("soundEnabled", e.target.checked)
                    }
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              {settings.enabled && notificationPermission === "granted" && (
                <>
                  <div className="setting-item">
                    <div className="setting-info">
                      <label className="setting-label">テスト通知</label>
                      <p className="setting-description">
                        通知機能が正しく動作するか確認します
                      </p>
                    </div>
                    <Button
                      variant="secondary"
                      onClick={handleTestNotification}
                    >
                      テスト通知を送信
                    </Button>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <label className="setting-label">リマインドテスト</label>
                      <p className="setting-description">
                        リマインド機能はバックエンドで実装予定です
                      </p>
                    </div>
                    <Button
                      variant="secondary"
                      onClick={handleTestReminder}
                      disabled
                    >
                      リマインドをテスト（準備中）
                    </Button>
                  </div>
                </>
              )}
            </>
          )}
        </Card>

        <Card className="settings-section">
          <h2 className="section-title">アプリ情報</h2>
          <div className="app-info">
            <p>
              <strong>バージョン:</strong> 1.0.0
            </p>
            <p>
              <strong>開発者:</strong> Todo App Team
            </p>
            <p>
              <strong>技術スタック:</strong> React + TypeScript
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

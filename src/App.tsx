import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { AddTaskPage } from "./pages/AddTaskPage";
import { SettingsPage } from "./pages/SettingsPage";
// import { ReminderScheduler } from "./utils/reminderScheduler";
import "./App.css";

function App() {
  useEffect(() => {
    // TODO: バックエンド実装時にWebSocket接続を追加
    // const socket = new WebSocket('ws://localhost:8000/ws');
    // socket.onmessage = handleNotification;

    // リマインド機能はバックエンドで実装予定
    // const scheduler = ReminderScheduler.getInstance();
    // scheduler.start();

    return () => {
      // scheduler.stop();
    };
  }, []);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/add-task" element={<AddTaskPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

import React, { useState, useEffect } from "react";
import { FaPlus, FaTrash } from "react-icons/fa";
import { Modal } from "./Modal";
import { Button } from "./Button";
import { FormField, TextArea } from "./FormField";
import type { Task, TaskStatus } from "../types/task";

interface TaskCompletionModalProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  onComplete: (
    taskId: string,
    status: TaskStatus,
    comment?: string,
    progress?: number,
    reminderTimes?: string[]
  ) => void;
}

export const TaskCompletionModal: React.FC<TaskCompletionModalProps> = ({
  task,
  isOpen,
  onClose,
  onComplete,
}) => {
  const [comment, setComment] = useState("");
  const [progress, setProgress] = useState(0);
  const [selectedStatus, setSelectedStatus] = useState<TaskStatus | null>(null);
  const [reminderTimes, setReminderTimes] = useState<string[]>([]);

  // モーダルが開かれた時に現在のタスクの進捗度を設定
  useEffect(() => {
    if (task && isOpen) {
      setProgress(task.progress || 0);
      setComment(task.incompleteReason || "");
      setSelectedStatus(task.status);
      setReminderTimes(task.reminderTimes || []);
    }
  }, [task, isOpen]);

  const handleStatusSelect = (status: TaskStatus) => {
    setSelectedStatus(status);
  };

  const addReminderTime = () => {
    if (reminderTimes.length < 3) {
      setReminderTimes([...reminderTimes, "09:00"]);
    }
  };

  const removeReminderTime = (index: number) => {
    setReminderTimes(reminderTimes.filter((_, i) => i !== index));
  };

  const updateReminderTime = (index: number, time: string) => {
    setReminderTimes(reminderTimes.map((t, i) => (i === index ? time : t)));
  };

  const handleOK = () => {
    if (task && selectedStatus) {
      onComplete(task.id, selectedStatus, comment, progress, reminderTimes);
      onClose();
    }
  };

  const handleClose = () => {
    setComment("");
    setProgress(0);
    setSelectedStatus(null);
    setReminderTimes([]);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="タスクの完了確認"
      size="medium"
    >
      {task && (
        <>
          <div className="task-info">
            <h3>{task.title}</h3>
            {task.description && <p>{task.description}</p>}
          </div>

          <div className="completion-options">
            <div className="option-group">
              <h4>タスクの状態を選択してください</h4>

              <div className="option-buttons">
                <Button
                  variant="success"
                  className={
                    selectedStatus === "completed" ? "selected-status" : ""
                  }
                  onClick={() => handleStatusSelect("completed")}
                  fullWidth
                >
                  ✓ 完了
                </Button>

                <Button
                  variant="warning"
                  className={
                    selectedStatus === "in-progress" ? "selected-status" : ""
                  }
                  onClick={() => handleStatusSelect("in-progress")}
                  fullWidth
                >
                  ▶ 進行中
                </Button>

                <Button
                  variant="secondary"
                  className={selectedStatus === "todo" ? "selected-status" : ""}
                  onClick={() => handleStatusSelect("todo")}
                  fullWidth
                >
                  ⏸ Todo
                </Button>
              </div>
            </div>

            <div className="option-group">
              <h4>進行中・Todoの場合の詳細</h4>

              <FormField
                label="コメント（任意）"
                help="進行状況や次回の予定などを入力してください"
              >
                <TextArea
                  value={comment}
                  onChange={setComment}
                  placeholder="進行状況や次回の予定などを入力してください..."
                  rows={3}
                />
              </FormField>

              <FormField label={`進捗度: ${progress}%`}>
                <div className="progress-slider-container">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={progress}
                    onChange={(e) => setProgress(Number(e.target.value))}
                    className="progress-slider"
                  />
                  <div
                    className="progress-slider-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </FormField>

              <FormField
                label={<>🔔 リマインド設定</>}
                help={`最大3つまでリマインド時間を設定できます (${reminderTimes.length}/3)`}
              >
                <div className="reminder-times-container">
                  {reminderTimes.map((time, index) => (
                    <div key={index} className="reminder-time-item">
                      <input
                        type="time"
                        value={time}
                        onChange={(e) =>
                          updateReminderTime(index, e.target.value)
                        }
                        className="reminder-time-input"
                      />
                      <button
                        type="button"
                        onClick={() => removeReminderTime(index)}
                        className="remove-reminder-btn"
                      >
                        {React.createElement(FaTrash as any)}
                      </button>
                    </div>
                  ))}
                  {reminderTimes.length < 3 && (
                    <button
                      type="button"
                      onClick={addReminderTime}
                      className="add-reminder-btn"
                    >
                      {React.createElement(FaPlus as any)} リマインド時間を追加
                    </button>
                  )}
                </div>
              </FormField>
            </div>
          </div>

          <div className="modal-footer">
            <Button variant="secondary" onClick={handleClose}>
              キャンセル
            </Button>
            <Button
              variant="primary"
              onClick={handleOK}
              disabled={selectedStatus === null}
            >
              OK
            </Button>
          </div>
        </>
      )}
    </Modal>
  );
};

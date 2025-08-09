import React from "react";
import { Card } from "./Card";
import { Button } from "./Button";
import type { Task, TaskStatus } from "../types/task";

interface TaskCardProps {
  task: Task;
  onComplete: (
    taskId: string,
    status: TaskStatus,
    comment?: string,
    progress?: number
  ) => void;
  onDelete: (taskId: string) => void;
  onViewDetail: (task: Task) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onComplete,
  onDelete,
  onViewDetail,
}) => {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("ja-JP", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleComplete = () => {
    onComplete(task.id, "completed");
  };

  const handleInProgress = () => {
    onComplete(task.id, "in-progress");
  };

  const handleDelete = () => {
    if (window.confirm("このタスクを削除しますか？")) {
      onDelete(task.id);
    }
  };

  return (
    <Card
      className={`task-card ${task.status === "completed" ? "completed" : ""}`}
      hoverable
    >
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <div
          className={`task-status ${
            task.status === "completed"
              ? "completed"
              : task.status === "in-progress"
              ? "in-progress"
              : "todo"
          }`}
        >
          {task.status === "completed"
            ? "完了"
            : task.status === "in-progress"
            ? "進行中"
            : "Todo"}
        </div>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-meta">
        <div className="meta-item">
          🕐
          <span>作成: {formatTime(task.createdAt)}</span>
        </div>

        {task.reminderTimes.length > 0 && (
          <div className="meta-item">
            🔔
            <span>リマインド: {task.reminderTimes.join(", ")}</span>
          </div>
        )}

        {task.status === "completed" && task.completedAt && (
          <div className="meta-item completed">
            ✓<span>完了: {formatTime(task.completedAt)}</span>
          </div>
        )}

        {task.status !== "completed" && task.incompleteReason && (
          <div className="meta-item comment">
            💬<span>コメント: {task.incompleteReason}</span>
          </div>
        )}

        {task.progress !== undefined && (
          <div className="task-progress">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${task.progress}%` }}
              />
            </div>
            <span className="progress-text">{task.progress}%</span>
          </div>
        )}
      </div>

      <div className="task-actions">
        {task.status === "todo" && (
          <>
            <Button variant="success" size="small" onClick={handleInProgress}>
              ▶ 開始
            </Button>
            <Button
              variant="secondary"
              size="small"
              onClick={() => onViewDetail(task)}
            >
              詳細
            </Button>
          </>
        )}
        {task.status === "in-progress" && (
          <>
            <Button variant="success" size="small" onClick={handleComplete}>
              ✓ 完了
            </Button>
            <Button
              variant="secondary"
              size="small"
              onClick={() => onViewDetail(task)}
            >
              詳細
            </Button>
          </>
        )}
        {task.status === "completed" && (
          <Button
            variant="secondary"
            size="small"
            onClick={() => onViewDetail(task)}
          >
            詳細
          </Button>
        )}
        <Button variant="danger" size="small" onClick={handleDelete}>
          🗑 削除
        </Button>
      </div>
    </Card>
  );
};

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
import { Card } from "../components/Card";
import { TaskCard } from "../components/TaskCard";
import { TaskCompletionModal } from "../components/TaskCompletionModal";
import { useTasks } from "../hooks/useTasks";
import type { Task, TaskStatus } from "../types/task";

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { tasks, updateTaskCompletion, deleteTask } = useTasks();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 今日のタスクを取得
  const todayTasks = tasks.filter((task) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const taskDate = new Date(task.createdAt);
    taskDate.setHours(0, 0, 0, 0);
    return taskDate.getTime() === today.getTime();
  });

  const todoTasks = todayTasks.filter((task) => task.status === "todo");
  const inProgressTasks = todayTasks.filter(
    (task) => task.status === "in-progress"
  );
  const completedTasks = todayTasks.filter(
    (task) => task.status === "completed"
  );
  const completionRate =
    todayTasks.length > 0
      ? Math.round((completedTasks.length / todayTasks.length) * 100)
      : 0;

  const handleComplete = (
    taskId: string,
    status: TaskStatus,
    comment?: string,
    progress?: number,
    reminderTimes?: string[]
  ) => {
    updateTaskCompletion(taskId, status, comment, progress, reminderTimes);
  };

  const handleDelete = (taskId: string) => {
    deleteTask(taskId);
  };

  const handleViewDetail = (task: Task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTask(null);
  };

  return (
    <div className="home-page">
      <Header
        title="今日のタスク"
        showSettingsButton
        onSettings={() => navigate("/settings")}
      />

      <Card className="completion-summary">
        <div className="completion-rate">
          ✓<span>完了率: {completionRate}%</span>
        </div>
        <div className="task-counts">
          <span>Todo: {todoTasks.length}</span>
          <span>進行中: {inProgressTasks.length}</span>
          <span>完了: {completedTasks.length}</span>
          <span>合計: {todayTasks.length}</span>
        </div>
      </Card>

      {todayTasks.length === 0 ? (
        <Card className="empty-state">
          <div className="empty-icon">📅</div>
          <h3>今日のタスクがありません</h3>
          <p>新しいタスクを追加して、今日一日を充実させましょう！</p>
          <button
            className="btn btn-primary"
            onClick={() => navigate("/add-task")}
          >
            + タスクを追加
          </button>
        </Card>
      ) : (
        <div className="tasks-container">
          {todoTasks.length > 0 && (
            <section className="task-section">
              <h2 className="section-title">Todo</h2>
              <div className="task-grid">
                {todoTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onComplete={handleComplete}
                    onDelete={handleDelete}
                    onViewDetail={handleViewDetail}
                  />
                ))}
              </div>
            </section>
          )}

          {inProgressTasks.length > 0 && (
            <section className="task-section">
              <h2 className="section-title">進行中のタスク</h2>
              <div className="task-grid">
                {inProgressTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onComplete={handleComplete}
                    onDelete={handleDelete}
                    onViewDetail={handleViewDetail}
                  />
                ))}
              </div>
            </section>
          )}

          {completedTasks.length > 0 && (
            <section className="task-section">
              <h2 className="section-title">完了したタスク</h2>
              <div className="task-grid">
                {completedTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onComplete={handleComplete}
                    onDelete={handleDelete}
                    onViewDetail={handleViewDetail}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* タスク追加ボタンを画面下部に配置 */}
      <div className="add-task-fab">
        <button
          className="btn btn-primary btn-fab"
          onClick={() => navigate("/add-task")}
          title="タスクを追加"
        >
          +
        </button>
      </div>

      <TaskCompletionModal
        task={selectedTask}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onComplete={handleComplete}
      />
    </div>
  );
};

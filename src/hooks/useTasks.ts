import { useState, useEffect, useCallback } from "react";
import type { Task, TaskFormData, TaskStatus } from "../types/task";

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  // ローカルストレージからタスクを読み込み
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks).map((task: any) => {
          // 既存のタスクデータを新しい構造に移行
          const migratedTask = {
            ...task,
            createdAt: new Date(task.createdAt),
            updatedAt: new Date(task.updatedAt),
            completedAt: task.completedAt
              ? new Date(task.completedAt)
              : undefined,
          };

          // 古いcompletedフィールドを新しいstatusフィールドに移行
          if (task.completed !== undefined && !task.status) {
            migratedTask.status = task.completed ? "completed" : "todo";
          } else if (!task.status) {
            migratedTask.status = "todo";
          }

          return migratedTask;
        });
        setTasks(parsedTasks);
      } catch (error) {
        console.error("タスクの読み込みに失敗しました:", error);
      }
    }
  }, []);

  // タスクをローカルストレージに保存
  const saveTasks = useCallback((newTasks: Task[]) => {
    localStorage.setItem("tasks", JSON.stringify(newTasks));
  }, []);

  // タスクを追加
  const addTask = useCallback(
    (taskData: TaskFormData) => {
      const newTask: Task = {
        id: Date.now().toString(),
        title: taskData.title,
        description: taskData.description,
        status: "todo",
        createdAt: new Date(),
        updatedAt: new Date(),
        reminderTimes: taskData.reminderTimes,
      };

      setTasks((prevTasks) => {
        const newTasks = [...prevTasks, newTask];
        saveTasks(newTasks);
        return newTasks;
      });

      return newTask;
    },
    [saveTasks]
  );

  // タスクのステータスを更新
  const updateTaskCompletion = useCallback(
    (
      taskId: string,
      status: TaskStatus,
      comment?: string,
      progress?: number,
      reminderTimes?: string[]
    ) => {
      setTasks((prevTasks) => {
        const newTasks = prevTasks.map((task) => {
          if (task.id === taskId) {
            const updatedTask = {
              ...task,
              status,
              completedAt: status === "completed" ? new Date() : undefined,
              incompleteReason: status !== "completed" ? comment : undefined,
              progress: progress !== undefined ? progress : task.progress,
              reminderTimes:
                reminderTimes !== undefined
                  ? reminderTimes
                  : task.reminderTimes,
              updatedAt: new Date(),
            };
            console.log("Updating task:", taskId, "with progress:", progress);
            return updatedTask;
          }
          return task;
        });
        saveTasks(newTasks);
        return newTasks;
      });
    },
    [saveTasks]
  );

  // タスクを削除
  const deleteTask = useCallback(
    (taskId: string) => {
      setTasks((prevTasks) => {
        const newTasks = prevTasks.filter((task) => task.id !== taskId);
        saveTasks(newTasks);
        return newTasks;
      });
    },
    [saveTasks]
  );

  // 今日のタスクを取得
  const getTodayTasks = useCallback(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return tasks.filter((task) => {
      const taskDate = new Date(task.createdAt);
      taskDate.setHours(0, 0, 0, 0);
      return taskDate.getTime() === today.getTime();
    });
  }, [tasks]);

  // 完了済みタスクを取得
  const getCompletedTasks = useCallback(() => {
    return tasks.filter((task) => task.status === "completed");
  }, [tasks]);

  // 未完了タスクを取得
  const getIncompleteTasks = useCallback(() => {
    return tasks.filter((task) => task.status !== "completed");
  }, [tasks]);

  return {
    tasks,
    addTask,
    updateTaskCompletion,
    deleteTask,
    getTodayTasks,
    getCompletedTasks,
    getIncompleteTasks,
  };
};

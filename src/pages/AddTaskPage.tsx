import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaTrash } from "react-icons/fa";
import { Header } from "../components/Header";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { FormField, Input, TextArea } from "../components/FormField";
import { useTasks } from "../hooks/useTasks";
import type { TaskFormData } from "../types/task";

export const AddTaskPage: React.FC = () => {
  const navigate = useNavigate();
  const { addTask } = useTasks();
  const [formData, setFormData] = useState<TaskFormData>({
    title: "",
    description: "",
    reminderTimes: [],
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (field: keyof TaskFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const addReminderTime = () => {
    if (formData.reminderTimes.length < 3) {
      setFormData((prev) => ({
        ...prev,
        reminderTimes: [...prev.reminderTimes, "09:00"],
      }));
    }
  };

  const removeReminderTime = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      reminderTimes: prev.reminderTimes.filter((_, i) => i !== index),
    }));
  };

  const updateReminderTime = (index: number, time: string) => {
    setFormData((prev) => ({
      ...prev,
      reminderTimes: prev.reminderTimes.map((t, i) => (i === index ? time : t)),
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = "タスク名は必須です";
    }

    if (formData.title.length > 100) {
      newErrors.title = "タスク名は100文字以内で入力してください";
    }

    if (formData.description && formData.description.length > 500) {
      newErrors.description = "説明は500文字以内で入力してください";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      addTask(formData);
      navigate("/");
    } catch (error) {
      console.error("タスクの追加に失敗しました:", error);
      setErrors({ submit: "タスクの追加に失敗しました" });
    }
  };

  const handleCancel = () => {
    navigate("/");
  };

  return (
    <div className="add-task-page">
      <Header title="タスクを追加" showBackButton onBack={handleCancel} />

      <Card className="task-form">
        <form onSubmit={handleSubmit}>
          <FormField label="タスク名" required error={errors.title}>
            <Input
              value={formData.title}
              onChange={(value) => handleInputChange("title", value)}
              placeholder="今日やることを入力してください"
              maxLength={100}
            />
          </FormField>

          <FormField label="説明" error={errors.description}>
            <TextArea
              value={formData.description || ""}
              onChange={(value) => handleInputChange("description", value)}
              placeholder="タスクの詳細を入力してください（任意）"
              rows={4}
              maxLength={500}
            />
          </FormField>

          <FormField
            label={<>🔔 リマインド設定</>}
            help={`最大3つまでリマインド時間を設定できます (${formData.reminderTimes.length}/3)`}
          >
            <div className="reminder-times-container">
              {formData.reminderTimes.map((time, index) => (
                <div key={index} className="reminder-time-item">
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => updateReminderTime(index, e.target.value)}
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
              {formData.reminderTimes.length < 3 && (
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

          {errors.submit && (
            <div className="error-message">{errors.submit}</div>
          )}

          <div className="form-actions">
            <Button variant="secondary" onClick={handleCancel}>
              キャンセル
            </Button>
            <Button variant="primary" onClick={() => handleSubmit}>
              💾 タスクを追加
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

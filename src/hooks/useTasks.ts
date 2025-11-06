import { useState, useEffect } from 'react';
import type { Task } from '../types';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const savedTasks = localStorage.getItem('tasktrack-tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  const saveTasks = (newTasks: Task[]) => {
    setTasks(newTasks);
    localStorage.setItem('tasktrack-tasks', JSON.stringify(newTasks));
  };

  const addTask = (title: string, dueDate?: string, duration?: number, startDate?: string) => {
    const taskStartDate = startDate || new Date().toISOString().split('T')[0];
    const taskEndDate = duration 
      ? new Date(new Date(taskStartDate).getTime() + (duration - 1) * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      : taskStartDate;

    const newTask: Task = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title,
      completed: false,
      createdAt: new Date().toISOString(),
      dueDate,
      duration,
      dailyCompletions: {},
      startDate: taskStartDate,
      endDate: taskEndDate,
    };
    saveTasks([...tasks, newTask]);
  };

  const toggleTask = (id: string) => {
    const updatedTasks = tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks(updatedTasks);
  };

  const toggleDailyCompletion = (taskId: string, date: string) => {
    const updatedTasks = tasks.map(task => {
      if (task.id === taskId) {
        const newDailyCompletions = { ...task.dailyCompletions };
        newDailyCompletions[date] = !newDailyCompletions[date];
        
        // Check if all days are completed
        const allDaysCompleted = task.duration 
          ? Array.from({ length: task.duration }, (_, i) => {
              const dayDate = new Date(new Date(task.startDate).getTime() + i * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
              return newDailyCompletions[dayDate] || false;
            }).every(Boolean)
          : false;

        return {
          ...task,
          dailyCompletions: newDailyCompletions,
          completed: allDaysCompleted
        };
      }
      return task;
    });
    saveTasks(updatedTasks);
  };

  const deleteTask = (id: string) => {
    saveTasks(tasks.filter(task => task.id !== id));
  };

  const updateTask = (id: string, title: string, dueDate?: string, duration?: number, startDate?: string) => {
    const taskStartDate = startDate || new Date().toISOString().split('T')[0];
    const taskEndDate = duration 
      ? new Date(new Date(taskStartDate).getTime() + (duration - 1) * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      : taskStartDate;

    const updatedTasks = tasks.map(task =>
      task.id === id ? { 
        ...task, 
        title, 
        dueDate, 
        duration,
        startDate: taskStartDate,
        endDate: taskEndDate
      } : task
    );
    saveTasks(updatedTasks);
  };

  const getTasksForDate = (date: string) => {
    return tasks.filter(task => {
      const taskStart = new Date(task.startDate);
      const taskEnd = new Date(task.endDate);
      const checkDate = new Date(date);
      
      return checkDate >= taskStart && checkDate <= taskEnd;
    });
  };

  const getTasksForMonth = (year: number, month: number) => {
    const startOfMonth = new Date(year, month, 1);
    const endOfMonth = new Date(year, month + 1, 0);
    
    return tasks.filter(task => {
      const taskStart = new Date(task.startDate);
      const taskEnd = new Date(task.endDate);
      
      return (taskStart <= endOfMonth && taskEnd >= startOfMonth);
    });
  };

  return {
    tasks,
    addTask,
    toggleTask,
    toggleDailyCompletion,
    deleteTask,
    updateTask,
    getTasksForDate,
    getTasksForMonth,
  };
};
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Calendar, Check, X, Clock, CalendarDays, CheckCircle } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';

const CreateTask = () => {
  const [taskTitle, setTaskTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [duration, setDuration] = useState<number | ''>('');
  const [startDate, setStartDate] = useState('');
  const [tempTasks, setTempTasks] = useState<Array<{ title: string; dueDate: string; duration: number | ''; startDate: string }>>([]);

  const [showSaveConfirm, setShowSaveConfirm] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState<string | null>(null);
  const { addTask } = useTasks();

  const addTempTask = () => {
    if (taskTitle.trim()) {
      setTempTasks([...tempTasks, { title: taskTitle, dueDate, duration, startDate }]);
      setTaskTitle('');
      setDueDate('');
      setDuration('');
      setStartDate('');
    }
  };

  const removeTempTask = (index: number) => {
    setTempTasks(tempTasks.filter((_, i) => i !== index));
  };

  const handleSaveAllTasks = () => {
    setShowSaveConfirm(true);
  };

  const confirmSaveAllTasks = () => {
    tempTasks.forEach(task => {
      addTask(
        task.title, 
        task.dueDate || undefined, 
        task.duration || undefined, 
        task.startDate || undefined
      );
    });
    setTempTasks([]);
    setShowSaveConfirm(false);
    setShowSuccessPopup(`${tempTasks.length} task(s) saved successfully!`);
    setTimeout(() => setShowSuccessPopup(null), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-sm border p-6 mb-6"
      >
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Create New Tasks</h1>
        
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Task Title
            </label>
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder="Enter task description..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
              onKeyPress={(e) => e.key === 'Enter' && addTempTask()}
            />
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date (Optional)
              </label>
              <div className="relative">
                <CalendarDays className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Duration (Days)
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                <input
                  type="number"
                  min="1"
                  max="365"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value ? parseInt(e.target.value) : '')}
                  placeholder="How many days?"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Due Date (Optional)
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={addTempTask}
            disabled={!taskTitle.trim()}
            className="w-full bg-pink-500 text-white py-2 px-4 rounded-md hover:bg-pink-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Task
          </motion.button>
        </div>
      </motion.div>

      {tempTasks.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-sm border p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Tasks to Save ({tempTasks.length})
          </h2>
          
          <div className="space-y-2 mb-6">
            {tempTasks.map((task, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-md"
              >
                <div className="flex-1">
                  <span className="text-gray-900">{task.title}</span>
                  <div className="flex flex-wrap gap-2 mt-1 text-sm text-gray-500">
                    {task.startDate && (
                      <span>Start: {new Date(task.startDate).toLocaleDateString()}</span>
                    )}
                    {task.duration && (
                      <span>Duration: {task.duration} days</span>
                    )}
                    {task.dueDate && (
                      <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => removeTempTask(index)}
                  className="text-red-500 hover:text-red-700 p-1"
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            ))}
          </div>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSaveAllTasks}
            className="w-full bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 flex items-center justify-center"
          >
            <Check className="h-5 w-5 mr-2" />
            Save All Tasks
          </motion.button>
          
        </motion.div>
      )}

      {/* Save Confirmation Modal */}
      <AnimatePresence>
        {showSaveConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-lg p-6 max-w-sm mx-4"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Save Tasks</h3>
              <p className="text-gray-600 mb-6">Are you sure you want to save all {tempTasks.length} task(s)?</p>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowSaveConfirm(false)}
                  className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmSaveAllTasks}
                  className="flex-1 px-4 py-2 text-white bg-green-600 rounded-md hover:bg-green-700 transition-colors"
                >
                  Save All
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Popup */}
      <AnimatePresence>
        {showSuccessPopup && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2 z-50"
          >
            <CheckCircle className="h-5 w-5" />
            <span>{showSuccessPopup}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CreateTask;
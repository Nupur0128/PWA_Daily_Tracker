import { motion } from 'framer-motion';
import { TrendingUp, Target, Calendar, CheckCircle, CalendarDays } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import ShareButton from '../components/ShareButton';

const Performance = () => {
  const { tasks, getTasksForDate } = useTasks();
  
  const today = new Date().toISOString().split('T')[0];
  const todayTasks = getTasksForDate(today);
  
  const completedToday = todayTasks.filter(task => 
    task.dailyCompletions[today] || false
  ).length;
  const totalToday = todayTasks.length;
  const percentageToday = totalToday > 0 ? Math.round((completedToday / totalToday) * 100) : 0;
  
  // Calculate overall completion rate for all tasks
  const totalCompletedDays = tasks.reduce((sum, task) => {
    const dailyCompletions = task.dailyCompletions || {};
    return sum + Object.values(dailyCompletions).filter(Boolean).length;
  }, 0);
  
  const totalPossibleDays = tasks.reduce((sum, task) => {
    return sum + (task.duration || 1);
  }, 0);
  
  const overallPercentage = totalPossibleDays > 0 ? Math.round((totalCompletedDays / totalPossibleDays) * 100) : 0;

  // Calculate streak (consecutive days with completions)
  const calculateStreak = () => {
    let streak = 0;
    const today = new Date();
    
    for (let i = 0; i < 30; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);
      const dateString = checkDate.toISOString().split('T')[0];
      
      const dayTasks = getTasksForDate(dateString);
      const hasCompletion = dayTasks.some(task => {
        const dailyCompletions = task.dailyCompletions || {};
        return dailyCompletions[dateString];
      });
      
      if (hasCompletion) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  };

  const currentStreak = calculateStreak();

  const getPerformanceColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-500';
    if (percentage >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getProgressBarColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Performance Dashboard</h1>
        <p className="text-gray-600">Track your daily progress and completion streaks</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {/* Today's Performance */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-lg shadow-sm border p-6"
        >
          <div className="flex items-center mb-4">
            <Calendar className="h-6 w-6 text-pink-500 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Today's Progress</h2>
          </div>
          
          <div className="text-center mb-4">
            <div className={`text-4xl font-bold mb-2 ${getPerformanceColor(percentageToday)}`}>
              {percentageToday}%
            </div>
            <p className="text-gray-600">
              {completedToday} of {totalToday} tasks completed
            </p>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentageToday}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className={`h-3 rounded-full ${getProgressBarColor(percentageToday)}`}
            />
          </div>
          
          <div className="flex items-center justify-center text-sm text-gray-500">
            <Target className="h-4 w-4 mr-1" />
            Daily Goal: Complete all tasks
          </div>
        </motion.div>

        {/* Overall Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-sm border p-6"
        >
          <div className="flex items-center mb-4">
            <TrendingUp className="h-6 w-6 text-pink-500 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Overall Progress</h2>
          </div>
          
          <div className="text-center mb-4">
            <div className={`text-4xl font-bold mb-2 ${getPerformanceColor(overallPercentage)}`}>
              {overallPercentage}%
            </div>
            <p className="text-gray-600">
              {totalCompletedDays} of {totalPossibleDays} days completed
            </p>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${overallPercentage}%` }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
              className={`h-3 rounded-full ${getProgressBarColor(overallPercentage)}`}
            />
          </div>
          
          <div className="flex items-center justify-center text-sm text-gray-500">
            <CheckCircle className="h-4 w-4 mr-1" />
            Keep up the great work!
          </div>
        </motion.div>

        {/* Streak Counter */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-lg shadow-sm border p-6"
        >
          <div className="flex items-center mb-4">
            <Target className="h-6 w-6 text-pink-500 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Current Streak</h2>
          </div>
          
          <div className="text-center mb-4">
            <div className="text-4xl font-bold mb-2 text-pink-600">
              {currentStreak}
            </div>
            <p className="text-gray-600">
              {currentStreak === 1 ? 'day' : 'days'} in a row
            </p>
          </div>
          
          <div className="flex items-center justify-center text-sm text-gray-500">
            <CalendarDays className="h-4 w-4 mr-1" />
            {currentStreak > 0 ? 'Keep it up!' : 'Start your streak today!'}
          </div>
        </motion.div>
      </div>

      {/* Detailed Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-r from-pink-50 to-red-50 rounded-lg p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Detailed Statistics</h3>
        <div className="grid md:grid-cols-4 gap-4 text-sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-pink-600 mb-1">{tasks.length}</div>
            <p className="text-gray-600">Total Tasks</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">{totalCompletedDays}</div>
            <p className="text-gray-600">Days Completed</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">{totalPossibleDays}</div>
            <p className="text-gray-600">Total Days</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600 mb-1">{currentStreak}</div>
            <p className="text-gray-600">Current Streak</p>
          </div>
        </div>
      </motion.div>

      {/* Share Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-8"
      >
        <ShareButton tasks={tasks} />
      </motion.div>

      {/* Weekly Progress Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 bg-white rounded-lg shadow-sm border p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Progress</h3>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 7 }, (_, i) => {
            const date = new Date();
            date.setDate(date.getDate() - (6 - i));
            const dateString = date.toISOString().split('T')[0];
            const dayTasks = getTasksForDate(dateString);
            const completedCount = dayTasks.filter(task => {
              const dailyCompletions = task.dailyCompletions || {};
              return dailyCompletions[dateString];
            }).length;
            const totalCount = dayTasks.length;
            const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
            const isToday = dateString === today;
            
            return (
              <div key={dateString} className="text-center">
                <div className="text-xs text-gray-500 mb-2">
                  {date.toLocaleDateString('en', { weekday: 'short' })}
                </div>
                <div className={`w-full h-16 rounded-md flex items-center justify-center text-xs font-medium ${
                  isToday ? 'bg-pink-100 text-pink-800' : 'bg-gray-100 text-gray-600'
                }`}>
                  {percentage}%
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  {completedCount}/{totalCount}
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

export default Performance;
import { useState } from 'react';
import { useTasks } from '../hooks/useTasks';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Calendar = () => {
  const { tasks, toggleDailyCompletion } = useTasks();
  const [currentDate, setCurrentDate] = useState(new Date());

  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  // Get days in current month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // Get tasks for current month
  const monthTasks = tasks.filter(task => {
    const taskStart = new Date(task.startDate);
    const taskEnd = new Date(task.endDate);
    const monthStart = new Date(currentYear, currentMonth, 1);
    const monthEnd = new Date(currentYear, currentMonth + 1, 0);
    
    return (taskStart <= monthEnd && taskEnd >= monthStart);
  });

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const isTaskActiveOnDate = (task: any, date: number) => {
    const checkDate = new Date(currentYear, currentMonth, date);
    const taskStart = new Date(task.startDate);
    const taskEnd = new Date(task.endDate);
    
    return checkDate >= taskStart && checkDate <= taskEnd;
  };

  const getDateString = (date: number) => {
    return new Date(currentYear, currentMonth, date).toISOString().split('T')[0];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Calendar View</h1>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigateMonth('prev')}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <h2 className="text-xl font-semibold text-gray-700">
            {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h2>
          <button
            onClick={() => navigateMonth('next')}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Calendar Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider sticky left-0 bg-gray-50 z-10">
                  Tasks
                </th>
                {dates.map(date => (
                  <th key={date} className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[40px]">
                    {date}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {monthTasks.map(task => (
                <tr key={task.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 sticky left-0 bg-white z-10 border-r">
                    <div className="max-w-[200px] truncate" title={task.title}>
                      {task.title}
                    </div>
                  </td>
                  {dates.map(date => (
                    <td key={date} className="px-3 py-4 text-center">
                      {isTaskActiveOnDate(task, date) ? (
                        <input
                          type="checkbox"
                          checked={task.dailyCompletions[getDateString(date)] || false}
                          onChange={() => toggleDailyCompletion(task.id, getDateString(date))}
                          className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded cursor-pointer"
                        />
                      ) : (
                        <span className="text-gray-300">-</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
              {monthTasks.length === 0 && (
                <tr>
                  <td colSpan={dates.length + 1} className="px-6 py-8 text-center text-gray-500">
                    No tasks for this month
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
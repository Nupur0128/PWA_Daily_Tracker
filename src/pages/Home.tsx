import { motion } from 'framer-motion';
import { Plus, BarChart3, List, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const features = [
    {
      icon: Plus,
      title: 'Create Tasks',
      description: 'Add multiple tasks with due dates and organize your day',
      link: '/create',
      color: 'text-blue-500',
    },
    {
      icon: BarChart3,
      title: 'Track Performance',
      description: 'Monitor your daily completion rate and progress',
      link: '/performance',
      color: 'text-green-500',
    },
    {
      icon: List,
      title: 'Manage Tasks',
      description: 'View, edit, and delete all your tasks in one place',
      link: '/tasks',
      color: 'text-purple-500',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to TaskTrack
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Your personal task performance tracker. Stay organized and boost your productivity.
        </p>
        <div className="flex items-center justify-center text-pink-600">
          <CheckCircle className="h-6 w-6 mr-2" />
          <span className="text-lg font-medium">Simple. Effective. Powerful.</span>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link
              to={feature.link}
              className="block p-6 bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow"
            >
              <feature.icon className={`h-12 w-12 ${feature.color} mb-4`} />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-pink-50 to-red-50 rounded-lg p-8 text-center"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          How to Get Started
        </h2>
        <div className="grid md:grid-cols-3 gap-6 text-sm">
          <div>
            <div className="bg-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-2">
              1
            </div>
            <p className="text-gray-700">Create your first task with a due date</p>
          </div>
          <div>
            <div className="bg-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-2">
              2
            </div>
            <p className="text-gray-700">Check off tasks as you complete them</p>
          </div>
          <div>
            <div className="bg-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-2">
              3
            </div>
            <p className="text-gray-700">Track your performance and improve</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
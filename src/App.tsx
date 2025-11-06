import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import CreateTask from './pages/CreateTask';
import Performance from './pages/Performance';
import AllTasks from './pages/AllTasks';
import PublicShare from './pages/PublicShare';

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateTask />} />
          <Route path="/performance" element={<Performance />} />
          <Route path="/tasks" element={<AllTasks />} />
          <Route path="/share/:shareId" element={<PublicShare />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
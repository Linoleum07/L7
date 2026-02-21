import React, { useState, useEffect } from 'react';
import TodoTable from './components/TodoTable';
import AddTaskModal from './components/AddTaskModal';
import initialTasks from './data/tasks.json';
import './styles/App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [currentFilter, setCurrentFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setTasks(initialTasks.tasks);
  }, []);

  useEffect(() => {
    filterTasks(currentFilter);
  }, [tasks, currentFilter]);

  const filterTasks = (filter) => {
    let filtered = [];
    switch (filter) {
      case 'active':
        filtered = tasks.filter(task => task.status === 'Активная задача');
        break;
      case 'completed':
        filtered = tasks.filter(task => 
          task.status === 'Задача выполнена' || task.status === 'Задача отменена'
        );
        break;
      default:
        filtered = tasks;
    }
    setFilteredTasks(filtered);
  };

  const handleAddTask = (newTask) => {
    setTasks(prev => [...prev, newTask]);
    setIsModalOpen(false);
  };

  const handleDeleteTask = (taskId) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  const handleUpdateTask = (taskId, field, value) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, [field]: value } : task
    ));
  };

  const handleFilterChange = (filter) => {
    setCurrentFilter(filter);
  };

  return (
    <div className="app-container">
      {}
      <header className="header">
        <a 
          href="#all" 
          onClick={(e) => { e.preventDefault(); handleFilterChange('all'); }}
          className={currentFilter === 'all' ? 'active' : ''}
        >
          Все задачи
        </a>
        <a 
          href="#active" 
          onClick={(e) => { e.preventDefault(); handleFilterChange('active'); }}
          className={currentFilter === 'active' ? 'active' : ''}
        >
          Активные
        </a>
        <a 
          href="#completed" 
          onClick={(e) => { e.preventDefault(); handleFilterChange('completed'); }}
          className={currentFilter === 'completed' ? 'active' : ''}
        >
          Завершенные
        </a>
      </header>

      <div className="content">
        <TodoTable 
          tasks={filteredTasks}
          onDelete={handleDeleteTask}
          onUpdate={handleUpdateTask}
        />
        
        <button 
          className="add-task-btn"
          onClick={() => setIsModalOpen(true)}
        >
          Добавить задачу
        </button>
      </div>

      {isModalOpen && (
        <AddTaskModal 
          onClose={() => setIsModalOpen(false)}
          onAdd={handleAddTask}
        />
      )}
    </div>
  );
}

export default App;
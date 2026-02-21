import React, { useState } from 'react';

const TodoTable = ({ tasks, onDelete, onUpdate }) => {
  const [openStatusId, setOpenStatusId] = useState(null);

  const getStatusClass = (status) => {
    switch(status) {
      case 'Активная задача':
        return 'active';
      case 'Задача выполнена':
        return 'completed';
      case 'Задача отменена':
        return 'cancelled';
      default:
        return '';
    }
  };

  const isDateInPast = (dateString) => {
    const [day, month, year] = dateString.split('.').map(Number);
    const date = new Date(year, month - 1, day);
    const today = new Date();
    
    today.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);
    
    return date < today;
  };

  const handleStatusChange = (taskId, newStatus) => {
    onUpdate(taskId, 'status', newStatus);
    setOpenStatusId(null);
  };

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Описание</th>
            <th>Статус</th>
            <th>Дедлайн</th>
            <th className="delete-header"></th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(task => (
            <tr key={task.id}>
              <td>{task.description}</td>
              <td>
                <div className="status-dropdown-container">
                  <div 
                    className={`status-badge ${getStatusClass(task.status)}`}
                    onClick={() => setOpenStatusId(openStatusId === task.id ? null : task.id)}
                  >
                    {task.status}
                  </div>
                  {openStatusId === task.id && (
                    <div className="status-dropdown">
                      <div 
                        className={`dropdown-item ${task.status === 'Активная задача' ? 'active' : ''}`}
                        onClick={() => handleStatusChange(task.id, 'Активная задача')}
                      >
                        <span className="status-badge active">Активная задача</span>
                      </div>
                      <div 
                        className={`dropdown-item ${task.status === 'Задача выполнена' ? 'active' : ''}`}
                        onClick={() => handleStatusChange(task.id, 'Задача выполнена')}
                      >
                        <span className="status-badge completed">Задача выполнена</span>
                      </div>
                      <div 
                        className={`dropdown-item ${task.status === 'Задача отменена' ? 'active' : ''}`}
                        onClick={() => handleStatusChange(task.id, 'Задача отменена')}
                      >
                        <span className="status-badge cancelled">Задача отменена</span>
                      </div>
                    </div>
                  )}
                </div>
              </td>
              <td className={isDateInPast(task.deadline) ? 'deadline-past' : 'deadline-future'}>
                {task.deadline}
              </td>
              <td className="delete-cell">
                <span 
                  className="delete-icon"
                  onClick={() => onDelete(task.id)}
                  title="Удалить задачу"
                >
                  🗑️
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TodoTable;
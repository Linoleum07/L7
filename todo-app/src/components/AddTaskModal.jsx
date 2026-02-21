import React, { useState } from 'react';

const AddTaskModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    description: '',
    status: 'Активная задача',
    deadline: ''
  });
  const [errors, setErrors] = useState({});
  const [isStatusOpen, setIsStatusOpen] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.description.trim()) {
      newErrors.description = 'Обязательное поле';
    }
    if (!formData.status) {
      newErrors.status = 'Обязательное поле';
    }
    if (!formData.deadline) {
      newErrors.deadline = 'Обязательное поле';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onAdd({
      ...formData,
      id: Date.now().toString()
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleStatusSelect = (status) => {
    setFormData(prev => ({ ...prev, status }));
    setIsStatusOpen(false);
  };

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

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2>Добавить новую задачу</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Описание</label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Введите описание"
              className={errors.description ? 'error' : ''}
            />
            {errors.description && (
              <div className="error-message">{errors.description}</div>
            )}
          </div>

          <div className="form-group">
            <label>Статус</label>
            <div className="status-dropdown-container">
              <div 
                className={`status-badge ${getStatusClass(formData.status)}`}
                onClick={() => setIsStatusOpen(!isStatusOpen)}
              >
                {formData.status}
              </div>
              {isStatusOpen && (
                <div className="status-dropdown">
                  <div 
                    className="dropdown-item"
                    onClick={() => handleStatusSelect('Активная задача')}
                  >
                    <span className="status-badge active">Активная задача</span>
                  </div>
                  <div 
                    className="dropdown-item"
                    onClick={() => handleStatusSelect('Задача выполнена')}
                  >
                    <span className="status-badge completed">Задача выполнена</span>
                  </div>
                  <div 
                    className="dropdown-item"
                    onClick={() => handleStatusSelect('Задача отменена')}
                  >
                    <span className="status-badge cancelled">Задача отменена</span>
                  </div>
                </div>
              )}
            </div>
            {errors.status && (
              <div className="error-message">{errors.status}</div>
            )}
          </div>

          <div className="form-group">
            <label>Дедлайн</label>
            <input
              type="text"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              placeholder="Укажите дедлайн"
              className={errors.deadline ? 'error' : ''}
            />
            {errors.deadline && (
              <div className="error-message">{errors.deadline}</div>
            )}
          </div>

          <div className="modal-actions">
            <button type="submit">Добавить задачу</button>
            <button type="button" onClick={onClose}>Отмена</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTaskModal;
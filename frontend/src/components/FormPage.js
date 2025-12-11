import React, { useState, useEffect } from 'react';
import './FormPage.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

function FormPage() {
  const [formConfig, setFormConfig] = useState(null);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    fetchFormConfig();
  }, []);

  const fetchFormConfig = async () => {
    try {
      const response = await fetch(`${API_URL}/api/form-config`);
      const data = await response.json();
      if (data.success) {
        setFormConfig(data.config);
        // Initialize form data
        const initialData = {};
        data.config.questions.forEach(q => {
          initialData[q.id] = '';
        });
        setFormData(initialData);
      }
    } catch (error) {
      console.error('Error fetching form config:', error);
    }
  };

  const handleInputChange = (questionId, value) => {
    setFormData(prev => ({
      ...prev,
      [questionId]: value
    }));
    // Clear error for this field
    if (errors[questionId]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[questionId];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    formConfig.questions.forEach(question => {
      if (question.required && !formData[question.id]) {
        newErrors[question.id] = 'This field is required';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(`${API_URL}/api/responses`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus({ type: 'success', message: 'Form submitted successfully!' });
        // Reset form
        const initialData = {};
        formConfig.questions.forEach(q => {
          initialData[q.id] = '';
        });
        setFormData(initialData);
      } else {
        setSubmitStatus({ type: 'error', message: data.message || 'Failed to submit form' });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus({ type: 'error', message: 'Network error. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderField = (question) => {
    const value = formData[question.id] || '';
    const error = errors[question.id];

    switch (question.type) {
      case 'short-text':
        return (
          <div key={question.id} className="form-field">
            <label className="form-label">
              {question.label}
              {question.required && <span className="required">*</span>}
            </label>
            <input
              type="text"
              value={value}
              onChange={(e) => handleInputChange(question.id, e.target.value)}
              placeholder={question.placeholder || ''}
              className={`form-input ${error ? 'error' : ''}`}
            />
            {error && <span className="error-message">{error}</span>}
          </div>
        );

      case 'single-choice':
        return (
          <div key={question.id} className="form-field">
            <label className="form-label">
              {question.label}
              {question.required && <span className="required">*</span>}
            </label>
            <select
              value={value}
              onChange={(e) => handleInputChange(question.id, e.target.value)}
              className={`form-select ${error ? 'error' : ''}`}
            >
              <option value="">Select an option</option>
              {question.options.map((option, index) => (
                <option key={index} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {error && <span className="error-message">{error}</span>}
          </div>
        );

      default:
        return null;
    }
  };

  if (!formConfig) {
    return (
      <div className="form-container">
        <div className="loading">Loading form...</div>
      </div>
    );
  }

  return (
    <div className="form-container">
      <div className="form-wrapper">
        <div className="form-header">
          <h1>{formConfig.title}</h1>
          {formConfig.description && (
            <p className="form-description">{formConfig.description}</p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="form">
          {formConfig.questions.map(question => renderField(question))}

          {submitStatus && (
            <div className={`submit-status ${submitStatus.type}`}>
              {submitStatus.message}
            </div>
          )}

          <button
            type="submit"
            className="submit-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default FormPage;


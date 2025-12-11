import React, { useState, useEffect } from 'react';
import './AdminPage.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

function AdminPage() {
  const [responses, setResponses] = useState([]);
  const [formConfig, setFormConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [configRes, responsesRes] = await Promise.all([
        fetch(`${API_URL}/api/form-config`),
        fetch(`${API_URL}/api/responses`)
      ]);

      const configData = await configRes.json();
      const responsesData = await responsesRes.json();

      if (configData.success) {
        setFormConfig(configData.config);
      }

      if (responsesData.success) {
        setResponses(responsesData.responses);
      }
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to load responses. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return 'N/A';
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  if (loading) {
    return (
      <div className="admin-container">
        <div className="loading">Loading responses...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-container">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  if (!formConfig) {
    return (
      <div className="admin-container">
        <div className="error-message">Failed to load form configuration</div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="admin-wrapper">
        <div className="admin-header">
          <h1>Form Responses</h1>
          <p className="response-count">
            Total Responses: {responses.length}
          </p>
          <button onClick={fetchData} className="refresh-button">
            Refresh
          </button>
        </div>

        {responses.length === 0 ? (
          <div className="no-responses">
            No responses yet. Submit the form to see responses here.
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="responses-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  {formConfig.questions.map(question => (
                    <th key={question.id}>{question.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {responses.map((response, index) => (
                  <tr key={index}>
                    <td className="timestamp-cell">
                      {formatTimestamp(response.timestamp)}
                    </td>
                    {formConfig.questions.map(question => (
                      <td key={question.id}>
                        {response[question.id] || '-'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPage;


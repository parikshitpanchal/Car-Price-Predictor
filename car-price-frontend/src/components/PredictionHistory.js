// PredictionHistory.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import "../styles/NavbarFooter.css";
import "../styles/PredictionHistory.css";  // optional styling

function PredictionHistory() {
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchHistory = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/history/", {
        headers: {
          Authorization: `Token ${token}`,
        },
      });
      console.log("Fetched history:", res.data);
      setHistory(res.data);
    } catch (err) {
      console.error("Error fetching prediction history:", err);
      setError("Could not load prediction history.");
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const deleteSingleEntry = async (entryId) => {
    if (!window.confirm("Are you sure you want to delete this prediction?")) {
      return;
    }

    const token = localStorage.getItem("token");
    try {
      setLoading(true);
      await axios.delete(`http://127.0.0.1:8000/api/history/${entryId}/delete/`, {
        headers: {
          Authorization: `Token ${token}`,
        },
      });
      // Refresh the history after deletion
      await fetchHistory();
      alert("Prediction deleted successfully!");
    } catch (err) {
      console.error("Error deleting prediction:", err);
      alert("Failed to delete prediction. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const deleteAllHistory = async () => {
    if (!window.confirm("Are you sure you want to delete ALL prediction history? This action cannot be undone.")) {
      return;
    }

    const token = localStorage.getItem("token");
    try {
      setLoading(true);
      await axios.delete("http://127.0.0.1:8000/api/history/delete_all/", {
        headers: {
          Authorization: `Token ${token}`,
        },
      });
      setHistory([]);
      alert("All prediction history deleted successfully!");
    } catch (err) {
      console.error("Error deleting all history:", err);
      alert("Failed to delete all history. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="history-page">
      <div className="history-actions">
        <button className="back-btn" onClick={() => navigate(-1)}>&larr;Back</button>
        {history.length > 0 && (
          <button 
            className="btn delete-all-btn" 
            onClick={deleteAllHistory}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete All History"}
          </button>
        )}
      </div>
      
      <h2>Your Prediction History</h2>

      {error && <p className="error">{error}</p>}

      {history.length === 0 ? (
        <p>No prediction history available.</p>
      ) : (
        <table className="history-table">
          <thead>
            <tr>
              <th>Fuel Type</th>
              <th>Transmission</th>
              <th>Seller Type</th>
              <th>Owner</th>
              <th>Kms Driven</th>
              <th>Present Price (Lakh)</th>
              <th>Car Age (Years)</th>
              <th>Predicted Price (Lakh)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item, index) => (
              <tr key={index}>
                <td>{item.Fuel_Type}</td>
                <td>{item.Transmission}</td>
                <td>{item.Seller_Type}</td>
                <td>{item.Owner}</td>
                <td>{item.Kms_Driven}</td>
                <td>{item.Present_Price}</td>
                <td>{item.Car_Age}</td>
                <td><strong>{item.predicted_price.toFixed(2)}</strong></td>
                <td>
                  <button 
                    className="btn delete-btn"
                    onClick={() => deleteSingleEntry(item.id)}
                    disabled={loading}
                    title="Delete this prediction"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default PredictionHistory;

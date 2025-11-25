import React, { useState } from "react";
import './ThirdPage.css';
import { useNavigate } from "react-router-dom";

const ThirdPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    creditcard: false,
    mailcheck: false,
    inperson: false
  });

  const handleChange = (e) => {
    const { name, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: checked }));
  };

  const handleBack = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    navigate('/secondpage');
  };

  const handleSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    navigate('/thankyou');
  };

  return (
    <div className="thirdpage-container">
      <h2> Application Fee </h2>
      <h4>Payment is due 3 days prior to the start of the class</h4>
      <hr />

      <form>
        <label className="textabove">Payment Method: </label>

        <div className="checkbox-group">
          <label>
            <input
              type="checkbox"
              name="creditcard"
              checked={formData.creditcard}
              onChange={handleChange}
            />
            Credit Card
          </label>

          <label>
            <input
              type="checkbox"
              name="mailcheck"
              checked={formData.mailcheck}
              onChange={handleChange}
            />
            Mail a Check
          </label>

          <label>
            <input
              type="checkbox"
              name="inperson"
              checked={formData.inperson}
              onChange={handleChange}
            />
            In-person at school
          </label>
        </div>
      </form>

      <hr />

      <div className="navigation-buttons">
        <button type="button" className="backbtn" onClick={handleBack}>Back</button>
        <button type="button" className="submitbtn" onClick={handleSubmit}>Submit Application</button>
      </div>
    </div>
  );
};

export default ThirdPage;

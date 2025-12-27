import React, { useContext } from "react";
import './ThirdPage.css';
import { useNavigate } from "react-router-dom";
import { FormContext } from "../context/FormContext";

const ThirdPage = () => {
  const navigate = useNavigate();
  const { formData, setFormData } = useContext(FormContext); // <- use context

  const handleChange = (e) => {
    const { name, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: checked }));
  };

  const handleBack = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    navigate('/secondpage');
  };

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();

    try {
      const response = await fetch('http://localhost:3000/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData) // send full object
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      console.log('API Response:', data);
      alert('Form submitted successfully! Check console for response.');
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Failed to submit form. Check console for details.');
    }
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
              checked={formData.creditcard || false}
              onChange={handleChange}
            />
            Credit Card
          </label>

          <label>
            <input
              type="checkbox"
              name="mailcheck"
              checked={formData.mailcheck || false}
              onChange={handleChange}
            />
            Mail a Check
          </label>

          <label>
            <input
              type="checkbox"
              name="inperson"
              checked={formData.inperson || false}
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

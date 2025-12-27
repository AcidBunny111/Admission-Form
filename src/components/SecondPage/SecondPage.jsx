import React, { useContext } from "react";
import './SecondPage.css';
import countries from "../countries/countries";
import { useNavigate } from "react-router-dom";
import { FormContext } from "../context/FormContext";

const SecondPage = () => {
    const Navigate = useNavigate();
    const { formData, setFormData } = useContext(FormContext); // <- useContext

    const handlenext = () =>{
        Navigate('/ThirdPage')
    }

    const handleback = () =>{
        Navigate('/')
    }

   const handlechange = (event) => {
        console.log('user input', event.target.value);
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        })
        console.log('FormData', formData)
    }

    return (
        <>
            <div className="secondpage-container">
                <h2> Education </h2>
                <hr />
                <form>
                    <div className="school-graduation">
                        <div>
                            <label className="textabove"> High School or Equivalent Name </label> <br />
                            <input type="text" name="hsname" value={formData.hsname} onChange={handlechange} /> <br />
                        </div>
                        <div>
                            <label className="textabove"> Graduation Date </label> <br />
                            <input type="date" name="hsgraduationdate" value={formData.hsgraduationdate} onChange={handlechange} /> <br />
                            <label className="textunder">Date</label>
                        </div>
                    </div>

                    <label className="textabove"> School Address  </label>
                    <div className="school-address">
                        <div>
                            <input type="text" name="schooladdress" value={formData.schooladdress} onChange={handlechange} /> <br />
                            <label className="textunder">  City</label>
                        </div>
                        <div>
                            <input type="text" name="state" value={formData.state} onChange={handlechange} /> <br />
                            <label className="textunder">  State/Province </label>
                        </div>
                    </div>

                    <div>
                        <select name="country" value={formData.country} onChange={handlechange} >
                            <option value="">Select Country</option>
                            {countries.map((country, index) => (
                                <option key={index} value={country}>{country}</option>
                            ))}
                        </select >
                        <label className="textunder"> Country </label>
                    </div>
                </form>

                <hr />
                <div className="button-wrapper">
                    <button className="previousbtn" onClick={handleback}> Back </button>
                    <button className="nextbtn" onClick={handlenext}> Next </button>
                </div>
            </div>
        </>
    )
}

export default SecondPage;

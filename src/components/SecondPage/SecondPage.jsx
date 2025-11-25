import React from "react";
import './SecondPage.css';
import countries from "../countries/countries";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const SecondPage = () => {
    const Navigate = useNavigate();

    const handlenext = () =>{
        Navigate('/ThirdPage')
    }

    const handleback = () =>{
        Navigate('/')
    }

    const [FormData, setFormData] = useState({
        hsname: '',
        hsgraduationdate: '',
        schooladdress: '',
        state: '',
        country: ''
    })

   const handlechange = (event) => {
        console.log('user input', event.target.value);
        setFormData({
            ...FormData,
            [event.target.name]: event.target.value
        })
        console.log('FormData', FormData)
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
                            <input type="text" name="hsname" value={FormData.hsname} onChange={handlechange} /> <br />
                        </div>
                        <div>
                            <label className="textabove"> Graduation Date </label> <br />
                            <input type="date" name="hsgraduationdate" value={FormData.hsgraduationdate} onChange={handlechange} /> <br />
                            <label className="textunder">Date</label>
                        </div>
                    </div>

                    <label className="textabove"> School Address  </label>
                    <div className="school-address">

                        <div>
                            <input type="text" name="schooladdress" value={FormData.schooladdress} onChange={handlechange} /> <br />
                            <label className="textunder">  City</label>
                        </div>
                        <div>
                            <input type="text" name="state" value={FormData.state} onChange={handlechange} /> <br />
                            <label className="textunder">  State/Province </label>
                        </div>
                    </div>

                    <div>
                        <select name="country" value={FormData.country} onChange={handlechange} >
                            {countries.map((country, index) => {
                                return (
                                    <option key={index} value={country}>{country}</option>
                                )
                            })}
                           
                        </select >
                         <label className="textunder"> Country </label>
                    </div>
                    </form >

                    <hr />
                    <div className="button-wrapper">
                        <button className="previousbtn" onClick={handleback}> Back </button>
                        <button className="nextbtn" onClick={handlenext}> Next </button>
                    </div>


                

            </div >
        </>
    )
}

export default SecondPage;
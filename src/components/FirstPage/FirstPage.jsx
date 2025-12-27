import React, { useContext } from 'react'
import './FirstPage.css'
import countries from '../countries/countries'
import { months } from '../countries/countries'
import { useNavigate } from 'react-router-dom'
import { FormContext } from '../context/FormContext'

const FirstPage = () => {
    const Navigate = useNavigate();
    const { formData, setFormData } = useContext(FormContext); // <- switched to context

    const handlenext = () => {
        Navigate('/SecondPage')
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
            <div className="firstpage-container">
                <span style={{fontWeight: 600, fontSize: "32px"}}>College Admissions Form</span> <br />
                <span style={{fontWeight: 500, fontSize: "16px"}}>Enter your admission information below</span><br />
                <hr />
                <br />
                <form >
                    <label className="textabove"> Name </label> <br /> <br />
                    <div className='name'>
                        <div className='a'>
                            <input type="text" name="firstname" value={formData.firstname} onChange={handlechange} /> 
                            <label className='textunder' > First Name </label>
                        </div>
                        <div className='a'>
                            <input type="text" name="middlename" value={formData.middlename} onChange={handlechange} /> 
                            <label className="textunder"> Middle Initial </label>
                        </div>
                        <div className='a'>
                            <input type="text" name="lastname" value={formData.lastname} onChange={handlechange} /> 
                            <label className="textunder"> Last Name </label>
                        </div>
                    </div> <br />

                    <label className="textabove"> Birth Date </label>
                    <br /> <br />
                    <div className='birth'>
                        <div className='a'>
                            <select name="birthMonth" value={formData.birthMonth} onChange={handlechange}>
                                <option value=""> Please Select a Month </option>
                                {months.map((month, index) => (
                                    <option key={index} value={index + 1}>
                                        {month}
                                    </option>
                                ))}
                            </select>
                            <label className="textunder"> Month </label>
                        </div>

                        <div className='a'>
                            <select name="day" value={formData.day} onChange={handlechange}>
                                <option value=""> Please select a day </option>
                                {[...Array(31)].map((_, index) => (
                                    <option key={index + 1} value={index + 1}> {index + 1} </option>
                                ))}
                            </select>
                            <label className="textunder"> Day </label>
                        </div>

                        <div className='a'>
                            <select name="year" value={formData.year} onChange={handlechange}>
                                <option value="">Please Select a Year</option>
                                {Array.from({ length: 2025 - 1920 + 1 }, (_, i) => 1920 + i).reverse().map(year => (
                                    <option key={year} value={year} > {year} </option>
                                ))}
                            </select>
                            <label className="textunder">Year</label>
                        </div>
                    </div>
                    <br /><br />

                    <div className="gender-country">
                        <div>
                            <label className="textabove"> Gender </label> <br /> <br />
                            <div className='radio'>
                                <div><input type="radio" name="gender" value="male" checked={formData.gender==="male"} onChange={handlechange} />   Male </div>
                                <div><input type="radio" name="gender" value="female" checked={formData.gender==="female"} onChange={handlechange} /> Female </div>
                            </div>
                        </div>
                        <div>
                            <label className="textabove">Of which country are you a citizen?</label> <br /> <br />
                            <select name="country" value={formData.country} onChange={handlechange}>
                                <option value="">Please Select</option>
                                {countries.map((country, index) => (
                                    <option key={index} value={country}> {country} </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <br /><br />

                    <div className='phone-email'>
                        <div>
                            <label className="textabove">Phone</label> <br />
                            <input type="text" name="phone" value={formData.phone} onChange={handlechange} placeholder='(000) 000-0000'/>
                        </div>

                        <div>
                            <label className="textabove"> E-mail Address </label> <br />
                            <input type="email" name="email" value={formData.email} onChange={handlechange} placeholder='ex: myname@example.com' /> <br />
                            <label className="textunder">example@example.com</label>
                        </div>
                    </div>
                    <br /><br />

                    <div>
                        <label className="textabove"> Mailing Address </label> <br /> <br />
                        <input type="text" name="address" value={formData.address} onChange={handlechange} /> <br />
                        <label className="textunder"> Street Address </label> <br /> <br />

                        <input type="text" name="address2" value={formData.address2} onChange={handlechange} /> <br />
                        <label className="textunder">Street Address 2</label> <br /> <br />

                        <div className='city-state'>
                            <div>
                                <input type="text" name='city' value={formData.city} onChange={handlechange} /> <br />
                                <label className="textunder"> City </label>
                            </div>

                            <div>
                                <input type="text" name='state' value={formData.state} onChange={handlechange} />  <br />
                                <label className="textunder"> State/Province </label>
                            </div>
                        </div>
                        <br />
                        <input type="text" name="zip" value={formData.zip} onChange={handlechange} />  <br />
                        <label className="textunder"> Zip/Postal Code </label>
                    </div>
                    <br /> <br />

                    <div className='emergency'>
                        <div>
                        <label className="textabove"> Emergency Contact </label> <br /> <br />
                        <input type="text" name="ecfirst" value={formData.ecfirst} onChange={handlechange} /> <br />
                        <label className="textunder">  First Name </label> <br />
                        </div>

                        <div>
                            <br /> <br />
                        <input type="text" name='eclast' value={formData.eclast} onChange={handlechange} /> <br />
                        <label className="textunder"> Last Name </label> <br />
                        </div>

                        <div>
                            <label className='textabove'>Relationship</label> <br /> <br />
                            <input type="text" name="ecrelationship" value={formData.ecrelationship} onChange={handlechange} /> <br />
                        </div>
                    </div> <br />

                    <div className='emergency'>
                        <div>
                        <label className="textabove"> Email </label> <br />
                        <input type="email" name="ecemail" value={formData.ecemail} onChange={handlechange} />  <br />
                        <label className="textunder">example@example.com</label>
                        </div>

                        <br />
                        <div>
                        <label className="textabove"> Phone </label> <br />
                        <input type="text" name="ecphone" value={formData.ecphone} onChange={handlechange} placeholder='(000) 000-0000' /> <br />
                        <label className='textunder'>Please enter a valid phone number.</label>
                        </div>
                    </div>

                    <br /><br />
                    <label className='textabove'>Do you speak any languages other than English?</label> <br /> <br />
                    <div className='radio'>
                    <div><input type="radio" name="languageyes" checked={formData.languageyes} onChange={handlechange} /> Yes   </div>
                    <div><input type="radio" name="languageno" checked={formData.languageno} onChange={handlechange} /> No </div>
                    </div>
                </form>
                <hr />
                <div className='next-button'>
                <button className='nextbtn' onClick={handlenext}> Next </button>
                </div>
            </div>
        </>
    )
}

export default FirstPage

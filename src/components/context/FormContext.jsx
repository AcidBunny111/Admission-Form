// src/context/FormContext.js
import React, { createContext, useState } from "react";

// 1. Create the context
export const FormContext = createContext();

// 2. Create a provider component
export const FormProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    // Page 1 fields
    firstname: '',
    middlename: '',
    lastname: '',
    address: '',
    address2: '',
    city: '',
    state: '',
    zip: '',
    country: '',
    birthMonth: '',
    day: '',
    year: '',
    gender: '',
    phone: '',
    email: '',
    ecfirst: '',
    eclast: '',
    ecrelationship: '',
    ecemail: '',
    ecphone: '',
    languageyes: false,
    languageno: false,

    // Page 2 fields
    hsname: '',
    hsgraduationdate: '',
    schooladdress: '',
    schoolstate: '',
    schoolcountry: '',

    // Page 3 fields
    creditcard: false,
    mailcheck: false,
    inperson: false
  });

  return (
    <FormContext.Provider value={{ formData, setFormData }}>
      {children}
    </FormContext.Provider>
  );
};

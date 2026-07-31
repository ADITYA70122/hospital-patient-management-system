import { useEffect, useState } from 'react'
import { getPatients } from "./services/patientService";

import './App.css'

import React from 'react'
import Home from './pages/Home';

const App = () => {

  useEffect(() => {
        loadPatients();
      },[]);

  const loadPatients = async () => {
    try {
      const response = await getPatients();

      console.log(response.data);
    }
    catch (error) {
      console.error(error);
    }
  };

  return (
    
    <div className="container py-5">


      <Home/>
    </div>
  )
}

export default App
import viteLogo from '/vite.svg'
import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Home from './Template/home';
import Table from './Template/table';
import Layout from './Template/Layout';
import Humidi from './Template/Humid';
import Temp from './Template/Temp';
import Incid from './Template/Incident';
import Logout from './Template/Logout';
import Rempl from './Template/Rempliss';


function App(){
    return (
        <Routes>
               <Route path="/" element={<Home />} />
               <Route path="/Layout" element={<Layout />} >
                  <Route index element={<Table />} />
                  <Route path="humid" element={<Humidi />} />
                  <Route path="temp" element={<Temp/>} />
                  <Route path="rempli" element={<Rempl/>}/>
                  <Route path="incid" element={<Incid/>} />
               </Route>
        </Routes>
        )
    };
export default App;
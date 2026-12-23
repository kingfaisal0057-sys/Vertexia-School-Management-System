
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Dashboard from './deshboard.jsx';
import Admissions from './Admission/Admissions.jsx';
import AdmissionPage1 from './Admission/Admissionpage1.jsx';
import AdmissionPage2 from './Admission/Admissionpage2.jsx';
import Students from './Students.jsx';
import ParentsGuardians from './Parents & Guardians.jsx';
import ClassesSections from './Classes & Sections.jsx';
import Subjects from './Subjects.jsx';
import ClassSchedule from './Class Schedule.jsx';
import CoursePlanner from './Course Planner.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/admissions" element={<Admissions />} />
      <Route path="/admission-form-1" element={<AdmissionPage1 />} />
      <Route path="/admission-form-2" element={<AdmissionPage2 />} />
      <Route path="/students" element={<Students />} />
      <Route path="/parents" element={<ParentsGuardians />} />
      <Route path="/classes" element={<ClassesSections />} />
      <Route path="/subjects" element={<Subjects />} />
      <Route path="/class-schedule" element={<ClassSchedule />} />
      <Route path="/course-planner" element={<CoursePlanner />} />
    </Routes>
  </BrowserRouter>
);

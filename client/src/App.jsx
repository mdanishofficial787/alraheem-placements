import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar.jsx'

import LandingPage from './pages/LandingPage.jsx'
import HireDevelopers from './pages/HireDevelopers.jsx'
import DeveloperProfile from './pages/DeveloperProfile.jsx'
import HireRequest from './pages/Hirerequest.jsx'

import FindJobs from './pages/FindJobs.jsx'
import JobDetails from './pages/JobDetails.jsx'
import Dashboard from './pages/Dashboard.jsx'
import EmployeeRegister from './pages/EmployeeRegister.jsx'
import CompanyRegister from './pages/CompanyRegister.jsx'
import RequirementMatches from './pages/RequirementMatches.jsx'
import HiringPackages from './pages/HiringPackages.jsx'

export default function App() {
  return (
    <div className="app">

      <Routes>

        {/* Home */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <LandingPage />
            </>
          }
        />

        {/* Find Talent */}
        <Route
          path="/hire-developers"
          element={
            <>
              <Navbar />
              <HireDevelopers />
            </>
          }
        />

        {/* Developer Profile */}
        <Route
          path="/developers/:id"
          element={
            <>
              <Navbar />
              <DeveloperProfile />
            </>
          }
        />

        {/* HIRING REQUEST */}
        <Route
          path="/hire/:id"
          element={
            <>
              <Navbar />
              <HireRequest />
            </>
          }
        />

        {/* Jobs */}
        <Route
          path="/find-jobs"
          element={
            <>
              <Navbar />
              <FindJobs />
            </>
          }
        />

        <Route
          path="/jobs/:id"
          element={
            <>
              <Navbar />
              <JobDetails />
            </>
          }
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <>
              <Navbar />
              <Dashboard />
            </>
          }
        />

        {/* Registration */}
        <Route
          path="/register-employee"
          element={
            <>
              <Navbar />
              <EmployeeRegister />
            </>
          }
        />

        <Route
          path="/register-company"
          element={
            <>
              <Navbar />
              <CompanyRegister />
            </>
          }
        />

        {/* Requirement Matches */}
        <Route
          path="/requirements/:id/matches"
          element={
            <>
              <Navbar />
              <RequirementMatches />
            </>
          }
        />

        {/* Outsource / Hiring Packages */}
        <Route
          path="/hiring-packages"
          element={
            <>
              <Navbar />
              <HiringPackages />
            </>
          }
        />

      </Routes>

    </div>
  )
}
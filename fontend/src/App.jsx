import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import "./assets/css/style.scss"
import Home from './components/frontend/Home';
import About from './components/frontend/About';
import Service from './components/frontend/Service';
import ServiceDetails from './components/frontend/ServiceDetails';
import Project from './components/frontend/Project';
import Blog from './components/frontend/Blog';
import Contact from './components/frontend/Contact';
import Login from './components/backend/Login';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Dashboard from './components/backend/Dashboard';
import RequreAuth from './components/common/RequreAuth';
import { default as ShowService } from './components/backend/services/Show';
import { default as CreateService } from './components/backend/services/Create';
import { default as EditService } from './components/backend/services/Edit';
import { default as ShowProject } from './components/backend/project/Show';
import { default as CreateProject } from './components/backend/project/Create';
import { default as EditProject } from './components/backend/project/Edit';
import { default as ShowArticle } from './components/backend/article/Show';
import { default as CreateArticle } from './components/backend/article/Create';
import { default as EditArticle } from './components/backend/article/Edit';
import { default as ShowTestimonial } from './components/backend/testimonial/Show';
import { default as CreateTestimonial } from './components/backend/testimonial/Create';
import { default as EditTestimonial } from './components/backend/testimonial/Edit';
import { default as ShowMember } from './components/backend/member/Show';
import { default as CreateMember } from './components/backend/member/Create';
import { default as EditMember } from './components/backend/member/Edit';
import ProjectDetails from './components/frontend/ProjectDetails';
import BlogDetails from './components/frontend/BlogDetails';


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Service />} />
          <Route path="/service/:id" element={<ServiceDetails />} />
          <Route path="/project" element={<Project />} />
          <Route path="/project/:id" element={<ProjectDetails />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin/login" element={<Login />} />

          <Route path="/admin/dashboard" element={
            <RequreAuth>
              <Dashboard />
            </RequreAuth>
          } />
          {/* Service Route */}
          <Route path="/admin/service" element={
            <RequreAuth>
              <ShowService />
            </RequreAuth>
          } />
          <Route path="/admin/service/create" element={
            <RequreAuth>
              <CreateService />
            </RequreAuth>
          } />
          <Route path="/admin/service/edit/:id" element={
            <RequreAuth>
              <EditService />
            </RequreAuth>
          } />
          {/* Projects Route */}
          <Route path="/admin/project" element={
            <RequreAuth>
              <ShowProject />
            </RequreAuth>
          } />
          <Route path="/admin/project/create" element={
            <RequreAuth>
              <CreateProject />
            </RequreAuth>
          } />
          <Route path="/admin/project/edit/:id" element={
            <RequreAuth>
              <EditProject />
            </RequreAuth>
          } />
          {/* Article Route */}
          <Route path="/admin/article" element={
            <RequreAuth>
              <ShowArticle />
            </RequreAuth>
          } />
          <Route path="/admin/article/create" element={
            <RequreAuth>
              <CreateArticle />
            </RequreAuth>
          } />
          <Route path="/admin/article/create" element={
            <RequreAuth>
              <CreateArticle />
            </RequreAuth>
          } />
          <Route path="/admin/article/edit/:id" element={
            <RequreAuth>
              <EditArticle />
            </RequreAuth>
          } />
          {/* Testimoninal Route */}
          <Route path="/admin/testimonial" element={
            <RequreAuth>
              <ShowTestimonial />
            </RequreAuth>
          } />
          <Route path="/admin/testimonial/create" element={
            <RequreAuth>
              <CreateTestimonial />
            </RequreAuth>
          } />
          <Route path="/admin/testimonial/edit/:id" element={
            <RequreAuth>
              <EditTestimonial />
            </RequreAuth>
          } />
          {/* Member Router */}
          <Route path="/admin/member" element={
            <RequreAuth>
              <ShowMember />
            </RequreAuth>
          } />
          <Route path="/admin/member/create" element={
            <RequreAuth>
              <CreateMember />
            </RequreAuth>
          } />
          <Route path="/admin/member/edit/:id" element={
            <RequreAuth>
              <EditMember />
            </RequreAuth>
          } />
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </>
  )
}

export default App

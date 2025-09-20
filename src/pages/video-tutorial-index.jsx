import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

import { VideoTutorialHome } from "./video-tutorial-home";
import { AdminLogin } from "./admin-login";
import { AdminDashboard } from "./admin-dashboard";
import { AddVideo } from "../components/add-video";
import { EditVideo } from "../components/edit-video";
import { DeleteVideo } from "../components/delete-video";
import { UserLogin } from "./user-login";
import { UserRegister } from "./user-register";
import { UserDashboard } from "./user-dashboard";

import './video-tutorial-index.css'

export function VideoTutorialIndex() {
  return (
    <div className="container-fluid bg-image">
      <BrowserRouter>
        <header className="text-white text-center pt-5">
          <div>
            <Link className="btn btn-light me-3 fs-5" to="/" >
              <span className="bi bi-webcam"></span>
            </Link>
            <span className="fs-1 fw-bold">Video Tutorials</span>
          </div>
          <div className="mt-1 fs-5"> / React, Java, AWS / </div>
        </header>
        <main className="mt-5">
          <Routes>
            <Route path="/" element={<VideoTutorialHome/>} />
            <Route path="admin-login" element={<AdminLogin/>} />
            <Route path="admin-dashboard" element={<AdminDashboard/>} />
            <Route path="add-video" element={<AddVideo/>} />
            <Route path="edit-video/:id" element={<EditVideo/>} />
            <Route path="delete-video/:id" element={<DeleteVideo/>} />
            <Route path="user-login" element={<UserLogin/>} />
            <Route path="user-register" element={<UserRegister/>} />
            <Route path="user-dashboard" element={<UserDashboard/>} />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  );
}

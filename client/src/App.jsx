import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import PostItemPage from './pages/PostItemPage';
import ItemDetailPage from './pages/ItemDetailPage';
import MyPostsPage from './pages/MyPostsPage';
import AdminPanelPage from './pages/AdminPanelPage';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Navbar />
      <main className="container mx-auto px-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/post-item" element={<PostItemPage />} />
            <Route path="/my-posts" element={<MyPostsPage />} />
            <Route path="/admin" element={<AdminPanelPage />} />
          </Route>
          <Route path="/item/:id" element={<ItemDetailPage />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;

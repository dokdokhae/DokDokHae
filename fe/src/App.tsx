// import React from 'react';
import { Outlet, createBrowserRouter, RouterProvider } from "react-router-dom";
import { Header } from "./components/ui/Header";
import TranslatePage from './pages/TranslatePage';
import SocialCallbackPage from './pages/SocialCallbackPage';
import NotFoundPage from "./pages/NotFoundPage";
import LikeListPage from "./pages/LikeListPage";
import MyPage from "./pages/MyPage";
import RecommendPage from "./pages/RecommendPage";
import SearchPage from "./pages/SearchPage";
import HistoryPage from './pages/HistoryPage';
import { InterestPage } from './pages/InterestPage';
import LevelTestPage from './pages/levelTestPage';
import ReportPage from './pages/ReportPage';
import LandingPage from './pages/LandingPage';
import ProtectRoute from './services/auth/ProtectRouter';

const LayoutWithHeader = () => {
  return (
    <>
      <div
        style={{ height: "100vh", display: "flex", flexDirection: "column" }}
      >
        <Header />
        <div style={{ flex: 1 }}>
          <Outlet />
        </div>
      </div>
    </>
  );
};

const router = createBrowserRouter([
  {
    element: <LayoutWithHeader />,
    children: [
      { path: "/", element: <ProtectRoute><RecommendPage /></ProtectRoute> },
      { path: "/like-articles", element: <LikeListPage /> },
      { path: "/history", element: <HistoryPage /> },
      { path: "/search", element: <SearchPage /> },
      { path: "/mypage", element: <MyPage /> },
      { path: "/translate", element: <TranslatePage /> },
      { path: '/report', element: <ReportPage /> },  
    ],
  },
  { path: '/social/callback', element: <SocialCallbackPage /> },
  { path: '/interest', element: <InterestPage /> },
  { path: '/level-test', element: <LevelTestPage onExit={() => (window.location.href = '/')} /> },  
  { path: '/landing', element: <LandingPage /> },  
  { path: "*", element: <NotFoundPage /> },

]);


function App() {

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
};

export default App;

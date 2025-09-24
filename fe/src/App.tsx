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
import ReverseProtectRoute from "./services/auth/ReverseProtectRouter";
import { VocabularyPage } from "./pages/VocabularyPage";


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
      { path: "/recommend", element: <ProtectRoute><RecommendPage /></ProtectRoute> },
      { path: "/likes", element: <ProtectRoute><LikeListPage /></ProtectRoute> },
      { path: "/history", element: <ProtectRoute><HistoryPage /></ProtectRoute> },
      { path: "/search", element: <ProtectRoute><SearchPage /></ProtectRoute> },
      { path: "/mypage", element: <ProtectRoute><MyPage /></ProtectRoute> },
      { path: "/translate/:articleId", element: <ProtectRoute><TranslatePage /></ProtectRoute> },
      { path: "/report/:articleId", element: <ProtectRoute><ReportPage /></ProtectRoute> },
      { path: "/vocabulary", element: <ProtectRoute><VocabularyPage /></ProtectRoute> },
    ],
  },
  { path: "/social/callback", element: <ReverseProtectRoute><SocialCallbackPage /></ReverseProtectRoute> },
  { path: "/interest", element: <ProtectRoute><InterestPage /></ProtectRoute> },
  { path: "/level-test", element: <ProtectRoute><LevelTestPage onExit={() => (window.location.href = '/')} /></ProtectRoute> },
  { path: "/", element: <ReverseProtectRoute><LandingPage /></ReverseProtectRoute> },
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

import React, { Suspense } from 'react';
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
const EyesLoading = React.lazy(() => import('./components/loading/eyesLoading'));
import LandingPage from './pages/LandingPage';
import ProtectRoute from './services/auth/ProtectRouter';
import ReverseProtectRoute from "./services/auth/ReverseProtectRouter";
import { VocabularyPage } from "./pages/VocabularyPage";
import Footer from './components/ui/Footer';
import ReadingListPage from './pages/ReadingListPage';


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
        <Footer />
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
      { path: "/saves", element: <ProtectRoute><ReadingListPage /></ProtectRoute> },
      { path: "/translate/:articleId", element: <ProtectRoute><TranslatePage /></ProtectRoute> },
      { path: "/report/:articleId", element: <ProtectRoute><ReportPage /></ProtectRoute> },
      // 로딩 페이지는 코드 스플리팅 + 보호. 직접 URL 접근은 거부할 수 없으므로 state 검사 필요
      { path: "/evaluation/:articleId", element: (
        <ProtectRoute>
          <Suspense>
            <EyesLoading />
          </Suspense>
        </ProtectRoute>
      ) },
      { path: "/vocabulary", element: <ProtectRoute><VocabularyPage /></ProtectRoute> },
    ],
  },
  { path: "/social/callback", element: <ReverseProtectRoute><SocialCallbackPage /></ReverseProtectRoute> },
  { path: "/interest", element: <ProtectRoute><InterestPage /></ProtectRoute> },
  { path: "/level-test", element: <ProtectRoute><LevelTestPage onExit={() => (window.location.href = '/recommend')} /></ProtectRoute> },
  { path: "/", element: <ReverseProtectRoute><LandingPage /></ReverseProtectRoute> },
  { path: "*", element: <NotFoundPage /> },

]);

function App() {
  return (
    <>
      <Suspense>
        <RouterProvider router={router} />
      </Suspense>
    </>
  );
};

export default App;

import { Suspense, lazy, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { initMetaPixel, trackPageView } from "@/lib/metaPixel";
import Layout from "@/Utilities/Layout";

// Lazy load pages for code splitting
const Home = lazy(() => import("@/Pages/Home"));
const About = lazy(() => import("@/Pages/About"));
const Contact = lazy(() => import("@/Pages/Contact"));
const Courses = lazy(() => import("@/Pages/Courses"));
const DiagnosticTest = lazy(() => import("@/Pages/DiagnosticTest"));
const CourseDetails = lazy(() => import("@/Pages/CourseDetails"));
const Notes = lazy(() => import("@/Pages/Notes"));
const Posts = lazy(() => import("@/Pages/Posts"));
const PostDetail = lazy(() => import("@/Pages/PostDetail"));
const LandingPage = lazy(() => import("@/Pages/LandingPage"));
const NotFound = lazy(() => import("@/Pages/NotFound"));

// Loading fallback component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#FFFBF0]">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#D97745]"></div>
  </div>
);

function MetaPixelPageViews() {
  const { pathname } = useLocation();
  useEffect(() => {
    initMetaPixel();
  }, []);
  useEffect(() => {
    trackPageView();
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <MetaPixelPageViews />
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
<Route path="/kursy" element={<Layout><Courses /></Layout>} />
        <Route path="/test-diagnostyczny-chemia" element={<Layout><DiagnosticTest /></Layout>} />
        <Route path="/kursy/:id" element={<Layout><CourseDetails /></Layout>} />
        <Route path="/notatki" element={<Layout><Notes /></Layout>} />
        <Route path="/blog/:slug" element={<Layout><PostDetail /></Layout>} />
        <Route path="/blog" element={<Layout><Posts /></Layout>} />
        <Route path="/o-mnie" element={<Layout><About /></Layout>} />
        <Route path="/kontakt" element={<Layout><Contact /></Layout>} />
        <Route path="/:landingSlug" element={<Layout><LandingPage /></Layout>} />
        <Route path="*" element={<Layout><NotFound /></Layout>} />
      </Routes>
    </Suspense>
  );
}

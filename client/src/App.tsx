import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import PublicShell from "./components/shell/PublicShell";
import { ThemeProvider } from "./contexts/ThemeContext";
import { APP_ROUTES, type AppRoute } from "./navigation/siteNavigation";
const Home = lazy(() => import("./pages/Home"));
const Courses = lazy(() => import("./pages/Courses"));
const LevelTest = lazy(() => import("./pages/LevelTest"));
const Notes = lazy(() => import("./pages/Notes"));
const Curriculum = lazy(() => import("./pages/Curriculum"));
const StudentDashboard = lazy(() => import("./pages/StudentDashboard"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const LearningLibrary = lazy(() => import("./pages/LearningLibrary"));
const WritingPractice = lazy(() => import("./pages/WritingPractice"));
const SpeakingPractice = lazy(() => import("./pages/SpeakingPractice"));
const Profile = lazy(() => import("./pages/Profile"));
const LearningFaq = lazy(() => import("./pages/LearningFaq"));
const Membership = lazy(() => import("./pages/Membership"));
const CommunityPreview = lazy(() => import("./pages/CommunityPreview"));
const Moderation = lazy(() => import("./pages/Moderation"));

const pages = { Home, Courses, LevelTest, Notes, Curriculum, StudentDashboard, AdminDashboard, LearningLibrary, WritingPractice, SpeakingPractice, Profile, LearningFaq, Membership, CommunityPreview, Moderation };
const routeTitles: Record<string, string> = {
  "/": "Learn Turkish through real conversation",
  "/dersler": "Courses and learning paths",
  "/uyelik": "Ways to learn",
  "/topluluk": "Community and speaking clubs",
  "/seviye-testi": "Turkish level check",
  "/mufredat": "Turkish curriculum",
  "/notlar": "Learning notes",
  "/ogrenme": "A1 learning path",
  "/yazma": "Writing practice",
  "/konusma": "Speaking practice",
  "/profil": "Your profile",
  "/soru-cevap": "Questions and answers",
  "/ogrenci-paneli": "My learning",
  "/yonetim": "Yönetim merkezi",
  "/moderasyon": "Community moderation",
};
// /ogrenme is still a member-audience route; only its outer chrome is shared for the guest sample flow.
const publicShellPaths = new Set(["/", "/dersler", "/uyelik", "/topluluk", "/seviye-testi", "/mufredat", "/notlar", "/ogrenme", "/yazma", "/konusma", "/profil", "/soru-cevap"]);

function RoutePage({ route }: { route: AppRoute }) {
  const Page = pages[route.component];
  const page = <Suspense fallback={<main className="dashboard-loading" role="status">Opening this page…</main>}><div data-route={route.path}><Page /></div></Suspense>;
  if (!publicShellPaths.has(route.path)) return page;
  return <PublicShell variant={route.path === "/seviye-testi" ? "navy" : "default"}>{page}</PublicShell>;
}

function Router() {
  const [location] = useLocation();
  useEffect(() => {
    // The learner experience is English-first; Turkish is the language being taught.
    // The teacher-only operations screen remains Turkish.
    document.documentElement.lang = location === "/yonetim" ? "tr" : "en";
    document.title = `${routeTitles[location] ?? "Page not found"} | Türkçe Akademi`;
  }, [location]);
  return <div className="route-page-enter" key={location}>
    <Switch>
      {APP_ROUTES.map((route) => <Route key={route.path} path={route.path}>{() => <RoutePage route={route} />}</Route>)}
      <Route path="/404"><NotFound /></Route>
      <Route><NotFound /></Route>
    </Switch>
  </div>;
}

function App() {
  return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><Toaster /><Router /></TooltipProvider></ThemeProvider></ErrorBoundary>;
}

export default App;

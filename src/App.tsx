import {Link, Route, Routes } from "react-router-dom";
import {lazy, Suspense } from "react";
import Home from "./pages/Home";
import LoadingSpinner from "./components/Loading";
import ErrorBoundary from "./components/ErrorBoundary";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Settings = lazy(() => import("./pages/Settings"));
const Profile = lazy(() => import("./pages/Profile"));

function ErrorFallback({ error, resetError}:   {error: Error; resetError: () => void }) {
  return (
    <div style={{ padding: "2rem"}}>
      <h2>Something went wrong</h2>
      <p>{error.message}</p>
      <button onClick={resetError}>Try again</button>
    </div>
  );
}
export default function App() {
  return (
    <div style={{padding: "16px"}}>
      <nav style={{ display: "flex", gap: "12px", marginBottom: "16px"}}>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/settings">Settings</Link>
        <Link to="/profile">Profile</Link>
      </nav>

      <ErrorBoundary fallback={(error, resetError) => <ErrorFallback error={error} resetError={resetError} />}>
       <Suspense fallback={<LoadingSpinner />}>
       <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/profile" element={<Profile />} />

       </Routes>
       </Suspense>
      </ErrorBoundary>
      
    </div>
  );
}

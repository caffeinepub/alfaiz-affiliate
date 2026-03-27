import { Toaster } from "@/components/ui/sonner";
import { Admin } from "./pages/Admin";
import { HomePage } from "./pages/HomePage";

function Router() {
  const path = window.location.pathname;
  if (path === "/admin") return <Admin />;
  return <HomePage />;
}

export default function App() {
  return (
    <>
      <Router />
      <Toaster />
    </>
  );
}

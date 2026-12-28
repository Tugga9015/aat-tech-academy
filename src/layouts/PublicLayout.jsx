import { Outlet } from "react-router-dom";
import PublicHeader from "../components/PublicHeader";
import PublicFooter from "../components/PublicFooter";

function PublicLayout() {
  return (
    <div className="min-h-screen">
      <PublicHeader />
      <Outlet />
      <PublicFooter />
    </div>
  );
}

export default PublicLayout;

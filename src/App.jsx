import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import NavBar from "./Components/NavBar/NavBar";
import SplashScreen from "./Components/SplashScreen/SplashScreen";
import Footer from "./Components/Footer/Footer";
import { useScrollContext } from "./context/ScrollContext";
import CursorMultifollow from "./Components/ui/motion-cursor-multifollow";

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const { footerRef } = useScrollContext();

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <CursorMultifollow>
      <NavBar />
      <main>
        <Outlet />
      </main>
      <div ref={footerRef} id="footer">
        <Footer />
      </div>
      <Analytics />
    </CursorMultifollow>
  );
}
export default App;
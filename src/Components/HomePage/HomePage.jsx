import React, { useState } from "react";
import FullPageScroll from "./FullPageScroll.jsx";
import TemplatePage from "../TemplatePage/TemplatePage.jsx";
import HomeIntro from "./HomeIntro.jsx";

function HomePage() {
  const [introDone, setIntroDone] = useState(false);

  // Show intro first; once finished, render main layout
  if (!introDone) {
    return <HomeIntro onFinished={() => setIntroDone(true)} />;
  }

  return (
    <TemplatePage>
      <FullPageScroll />
    </TemplatePage>
  );
}

export default HomePage;

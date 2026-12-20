import React from 'react';
import Main from './components/Main.js';
import { Route, Routes } from 'react-router';
import ViewPage from './components/views/ViewPage.js';
import OtherProjects from './components/projects/OtherProjects.js';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/AiToolbox" element={<ViewPage />} />
        <Route path="/TheQuickStopLibrary" element={<ViewPage />} />
        <Route path="/TheAdventure" element={<ViewPage />} />
        <Route path="/Thryv" element={<ViewPage />} />
        <Route path="/CrappyBird" element={<ViewPage />} />
        <Route path="/FranksRevenge" element={<ViewPage />} />
        <Route path="/TetrisReact" element={<ViewPage />} />
        {/* <Route path="/GeometryDash" element={<ViewPage />} /> */}
        <Route path="/TheNodeForge" element={<ViewPage />} />
        <Route path="/NextHoliday" element={<ViewPage />} />
        <Route path="/SSENotifications" element={<ViewPage />} />
        <Route path="/MacsClassicArcade" element={<ViewPage />} />
        <Route path="/TerminalQuest" element={<ViewPage />} />
        <Route path="/Glitchkins" element={<ViewPage />} />
        <Route path="/AgentIsland" element={<ViewPage />} />
        <Route path="/ChartMyData" element={<ViewPage />} />
        <Route path="/OtherProjects" element={<OtherProjects />} />
        <Route path="*" element={<Main />} />
      </Routes>
    </>
  );
}

export default App;

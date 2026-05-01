import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import WriteLetter from './pages/WriteLetter';
import Success from './pages/Success';
import LetterViewer from './pages/LetterViewer';

function App() {
  return (
    <div className="app-background min-h-screen text-ink">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/write" element={<WriteLetter />} />
        <Route path="/success/:id" element={<Success />} />
        <Route path="/letter/:id" element={<LetterViewer />} />
      </Routes>
    </div>
  );
}

export default App;

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import RepetitionExercise from './components/RepetitionExercise';
import DurationExercise from './components/DurationExercise';
import RunningExercise from './components/RunningExercise';

// App sets up the navigation stack using BrowserRouter.
// Each Route is like a "screen" in the app.
// The path is the URL, and the element is the component to show.

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/repetition/:name" element={<RepetitionExercise />} />
        <Route path="/duration/:name" element={<DurationExercise />} />
        <Route path="/running/:name" element={<RunningExercise />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

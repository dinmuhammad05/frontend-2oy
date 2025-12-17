import React from "react";
import { Routes, Route } from "react-router-dom";
import { MainLayout } from "./layout/main-layout";

const Home = React.lazy(() => import("./page/home"));
const Contact = React.lazy(() => import("./page/contact"));
const About = React.lazy(() => import("./page/about"));

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route
            path="/"
            element={
              <React.Suspense fallback={<h2>Loading</h2>}>
                <Home />
              </React.Suspense>
            }
          />
          <Route
            path="/contact"
            element={
              <React.Suspense fallback={<h2>Loading</h2>}>
                <Contact />
              </React.Suspense>
            }
          />
          <Route
            path="/about"
            element={
              <React.Suspense fallback={<h2>Loading</h2>}>
                <About />
              </React.Suspense>
            }
          />
        </Route>
      </Routes>
    </>
  );
}

export default App;

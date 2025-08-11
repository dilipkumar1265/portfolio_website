import React from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'animate.css';

import Header from './components/Header';
import About from './components/About';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <div className="container">
          <About />
          <Projects />
          <Resume />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
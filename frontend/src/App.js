import React from "react";
import { Provider } from 'react-redux';
import { Toaster } from 'sonner';
import { store } from './redux/store';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <Toaster 
          position="top-right" 
          richColors 
          closeButton
          duration={4000}
        />
        <Header />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </Provider>
  );
}

export default App;

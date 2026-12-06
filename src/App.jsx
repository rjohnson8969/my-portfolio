import React, { useRef } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import './App.css';

import PongGame from './PongGame';

function Home() {
  const containerRef = useRef(null);
  const projectsRef = useRef(null);

  // Track scroll progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  
  // Create parallax transforms
  const headerY = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  
  const projectsY = useTransform(scrollYProgress, [0.3, 1], [100, -100]);
  //const projectsOpacity = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);
  const projectsOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);


  const scrollToProjects = () => {
    projectsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const projects = [
    {
      title: 'Wireless Clustered SCADA System',
      description:'Fully wireless SCADA prototype using an ESP32-based wireless sensor network (WSN). Features a real-time FreeRTOS PID loop for reservoir level control, low-latency ESP-NOW peer-to-peer messaging with MAC-based addressing, and a custom HMI on an ST7789 TFT LCD with rotary encoder for monitoring and PID tuning.',
      githubLink: 'https://github.com/rjohnson8969/WSN-SCADA-Project',
      image: './images/HMI.png'
    },
    {
      title: 'ESP32 Stock Market Ticker',
      description: 'WiFi-enabled stock ticker using an ESP32 and Arduino C to display real-time market data on an ST7789 TFT display.',
      githubLink: 'https://github.com/rjohnson8969/stockTicker',
      image: './images/stockTicker.png'
    },
    {
      title: 'Sorting Algorithm Visualizer',
      description:
        'JavaScript-based sorting animation. Can demonstrate algorithms like bubble sort, merge sort, and bogo sort.',
      githubLink: 'https://github.com/rjohnson8969/sorting-visualizer', // placeholder
      image: './images/sortingAlgVisual.png'
    },
    {
      title: 'Pong',
      description:
        'Simple Pong game remake built in JavaScript with keyboard controls, increasing difficulty, and scoring mechanics.',
      githubLink: 'https://github.com/rjohnson8969/pong',
      image: './images/pong.png',
      playLink: '/pong'
    }
  ];

  return (
    <div className="App" ref={containerRef}>
      {/* Header with parallax */}
      <motion.header
        style={{
          y: headerY,
          opacity: headerOpacity
        }}
      >
        <motion.h1 
          initial={{ y: -50, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }} 
          transition={{ duration: 0.6 }}
        >
         Riley Johnson
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 0.6 }}
        >
          Hello! Welcome to my portfolio website. This site is designed to be a platform to allow me to showcase my favourite projects.
        </motion.p>
        
        {/* Animated Scroll Indicator */}
        <motion.div 
          className="scroll-indicator"
          onClick={scrollToProjects}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <motion.p className="scroll-text">Scroll to view projects</motion.p>
          <motion.div
            className="scroll-arrow"
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5V19M12 19L19 12M12 19L5 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
        </motion.div>
      </motion.header>

      {/* Projects section with parallax */}
      <motion.section
        style={{
          y: projectsY,
          opacity: projectsOpacity
        }}
      >
        <motion.h2 
          initial={{ y: -50, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }} 
          transition={{ duration: 0.5, delay: 1 }}
        >
          Projects
        </motion.h2>
        <motion.div 
          className="projects-grid"
          initial="hidden" 
          animate="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            visible: { transition: { staggerChildren: 0.2 } }
          }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              className="project-item"
              whileHover={{ scale: 1.02, transition: { duration: 0.1 } }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="links-container" style={{ display: 'flex', gap: '10px' }}>
                <a 
                  href={project.githubLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="github-link"
                >
                  <svg height="20" width="20" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path>
                  </svg>
                  GitHub
                </a>
                {/* Conditionally render "Play Now" button if a link exists */}
                  {project.playLink && (
                    <Link to={project.playLink} className="play-link-button" style={{
                      display: 'inline-flex', alignItems: 'center', textDecoration: 'none', 
                      background: '#28a745', color: 'white', padding: '5px 10px', borderRadius: '5px', fontSize: '0.9rem'
                    }}>
                      Play Now
                    </Link>
                  )}
              </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      <footer>
        <p>
          Contact me:  {' '}
          <a href="mailto:rileyjohnson313@gmail.com">rileyjohnson313@gmail.com</a> |{' '}
          <a href="https://www.linkedin.com/in/riley-johnson-eng" target="_blank" rel="noopener noreferrer">LinkedIn</a> |{' '}
          <a href="https://github.com/rjohnson8969" target="_blank" rel="noopener noreferrer">GitHub</a>
        </p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pong" element={<PongGame />} />
      </Routes>
    </Router>
  );
}

export default App;

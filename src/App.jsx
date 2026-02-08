import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './App.css';

const App = () => {
  const [scene, setScene] = useState('closed');
  const [currentPage, setCurrentPage] = useState(0);
  const [yesCount, setYesCount] = useState(0);
  const [noCount, setNoCount] = useState(0);
  const [responseType, setResponseType] = useState('');

  const bookPages = [
    {
      leftContent: (
        <div className="page-content">
          <h2>Hlo Bhavana,</h2>
          <p>Kocham ee book motham Chaduvu. Nenu ninnu sept 19 first time chusinapudu gudilo gantalu mogaye anni chepanule kani eddo kothaga anipinchindhi from then ninnu baga observe chestu unde nuvvu chusavo levo...</p>
          <div className="decorative-heart">💕</div>
        </div>
      ),
      rightContent: (
        <div className="page-content">
          <h2>Chapter 1</h2>
          <p>Melliaga melliaga I started to like you exams addi eedi anni chala fast ga complete avuthu unnaye nenu neeku ee vishayam chebudam anni try chesa from first year but kudaraledu I Love you bhavana❤️❤️</p>
          <div className="page-number">1</div>
        </div>
      )
    },
    {
      leftContent: (
        <div className="page-content">
          <h2>My Feelings</h2>
          <p>I love your energy I love your smile I love your presence nuvvu anukovachu naa gurinchi em telidu ga love ella anni my answer is telusukundam time undi ga...</p>
          <div className="decorative-heart">💖</div>
        </div>
      ),
      rightContent: (
        <div className="page-content">
          <h2>Chapter 2</h2>
          <p>Naa future ella untadho teludu but aa future lo nuvvu undhali anni anukuntunna ee vishayam chepochu but intha open ga chebuthana ante douth ye nuvvu ye decision tesukunna...</p>
          <div className="page-number">2</div>
        </div>
      )
    },
    {
      leftContent: (
        <div className="page-content">
          <h2>My Promise</h2>
          <p>I respect your decision but eddo oka responce evvu and at last eddi neeku kocham over anipinchochu but "nee kocham chanipolenu but chanipoye varaku thoduga unta"...</p>
          <div className="decorative-heart">💗</div>
        </div>
      ),
      rightContent: (
        <div className="page-content">
          <h2>Chapter 3</h2>
          <p>so bhavana ee book close cheyyakamundhu ee question ki answer evvu and will you be my valentine</p>
          <div className="page-number">3</div>
        </div>
      )
    }
  ];

  const handleBookClick = () => {
    setScene('open');
    setCurrentPage(0);
  };

  const handleYesClick = () => {
    const newCount = yesCount + 1;
    setYesCount(newCount);
    setResponseType('yes');
    localStorage.setItem('valentine_yes_count', newCount.toString());
  };

  const handleNoClick = () => {
    const newCount = noCount + 1;
    setNoCount(newCount);
    setResponseType('no');
    localStorage.setItem('valentine_no_count', newCount.toString());
  };

  const handleNextPage = () => {
    if (currentPage < 2) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleBackToBook = () => {
    setScene('closed');
    setCurrentPage(0);
    setResponseType('');
  };

  return (
    <div className="app" onWheel={(e) => e.preventDefault()}>
      {/* Scene 1: Closed Book */}
      {scene === 'closed' && (
        <motion.div
          className="scene"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="book closed"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBookClick}
          >
            <div className="book-cover">
              <motion.div
                className="book-text"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Click Me ❤️
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Scene 2: Opened Book with Pages */}
      {scene === 'open' && (
        <motion.div
          className="scene"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="book open"
            initial={{ rotateY: -90 }}
            animate={{ rotateY: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          >
            <div className="book-pages-container">
              {/* Left Page */}
              <div className="book-page left-page">
                <div className="page-content-wrapper">
                  {bookPages[currentPage].leftContent}
                </div>
              </div>
              
              {/* Right Page */}
              <div className="book-page right-page">
                <div className="page-content-wrapper">
                  {bookPages[currentPage].rightContent}
                </div>
              </div>
            </div>

            {/* Page Navigation */}
            <div className="page-navigation">
              <button 
                className="nav-btn prev-btn" 
                onClick={handlePrevPage}
                disabled={currentPage === 0}
              >
                ←
              </button>
              <span className="page-indicator">
                {currentPage + 1} / {bookPages.length}
              </span>
              <button 
                className="nav-btn next-btn" 
                onClick={handleNextPage}
                disabled={currentPage === 2}
              >
                →
              </button>
            </div>

            {/* Valentine Question - Only show on last page */}
            {currentPage === 2 && (
              <motion.div
                className="question-text"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                {"Will you be my Valentine? ❤️".split('').map((char, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.div>
            )}

            {/* YES/NO Buttons - Only show on last page */}
            {currentPage === 2 && (
              <motion.div
                className="answer-buttons"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <motion.button
                  className="answer-btn yes-btn"
                  whileHover={{ 
                    scale: 1.1,
                    boxShadow: "0 0 30px rgba(255, 105, 180, 0.8)"
                  }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleYesClick}
                >
                  YES
                </motion.button>
                
                <motion.button
                  className="answer-btn no-btn"
                  whileHover={{ 
                    scale: 1.1,
                    boxShadow: "0 0 30px rgba(255, 0, 0, 0.8)"
                  }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleNoClick}
                >
                  NO
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}

      {/* Scene 3: Response Scene - New Page */}
      {responseType && (
        <motion.div
          className="scene response-scene"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="response-page"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {responseType === 'yes' ? (
              <>
                <h1>💕 Late enti mari chepalsindhi chepu vinalani undi 💕</h1>
                <p>Nenu chala happy ayipoyanu! Thank you for saying yes!</p>
              </>
            ) : (
              <>
                <h1>😊 All the best keep smiling 😊</h1>
                <p>Thank you for your honesty. I respect your decision!</p>
              </>
            )}
            
            <div className="hearts-animation">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="floating-heart"
                  initial={{ 
                    scale: 0,
                    y: 0,
                    opacity: 0
                  }}
                  animate={{
                    scale: [0, 1, 0.5],
                    y: -100 - Math.random() * 200,
                    opacity: [0, 1, 0],
                    x: Math.random() * 200 - 100,
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    delay: i * 0.2,
                    repeat: Infinity,
                    repeatDelay: 2
                  }}
                >
                  {responseType === 'yes' ? '❤️' : '💙'}
                </motion.div>
              ))}
            </div>
            
            <motion.button
              className="back-to-book-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBackToBook}
            >
              Back to Book
            </motion.button>
          </motion.div>
        </motion.div>
      )}

      {/* Analytics Display */}
      <div className="analytics-display">
        <div className="analytics-item">
          <span>💕 YES: {yesCount}</span>
        </div>
        <div className="analytics-item">
          <span>💔 NO: {noCount}</span>
        </div>
      </div>
    </div>
  );
};

export default App;

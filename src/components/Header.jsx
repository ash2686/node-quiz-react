import React from 'react'
import './Header.css'

const Header = ({startGame,score,noq}) => {
  return (
    <>
    <div className="game-header">
        <div className="start-block">
          <button id="start-game" onClick={startGame}>Start Game</button>
        </div>
        <div className="header-text">
              <h1>Node JS Quiz</h1>
              <p>Take a quiz of 15 questions to test your Node JS knowledge</p>
        </div>
        <div className="header-score">
                <div className="scorecard">
                  <span>{score}</span> <p>Correct</p>
                  <div className="score-line"></div>
                  <span>{noq}</span> <p>Questions</p>
                </div>
        </div>
    </div>
    </>
  )
}

export default Header
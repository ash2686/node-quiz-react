import React from 'react'
import './Footer.css'

const Footer = ({nextQuestion, index, locked}) => {
  return (
    <>
        <div className="game-buttons">
          <button onClick={nextQuestion} id="next-question" disabled={!locked}>
            {index===14?"ScoreCard":"Next Question"}
          </button>
          <div className="game-hint">
               <p>Hint</p>
          </div>
        </div>
    </>
  )
}

export default Footer
import React, { useState } from 'react'
import { quizQuestions } from './components/QuizData'

import Header from './components/Header'
import Screen from './components/Screen'
import Footer from './components/Footer'
import './App.css'
import { createDefaultImportMeta } from 'vite/module-runner'

const App = () => {

      let [run, setRun] = useState(true)
      let [index,setIndex] = useState(0);
      let [ques,setQues] = useState(null);
      let [score,setScore] = useState(0);
      let [locked,setLocked] = useState(false);
      let [gameOver,setGameOver] = useState(false);
      let [flag,setFlag] = useState(false)
      


      let startGame = ()=>{
        setIndex(0);
        setQues(quizQuestions[0]);
        setRun(false);
        setGameOver(false);
        setScore(0);
      }
      // if(run){
      // setTimeout(()=>startGame(),10);
      
      // }
        
      let nextQuestion =()=>{
        setIndex(prev=>{
          let newIndex = prev+1;
          setQues(quizQuestions[newIndex]);
          if(newIndex===quizQuestions.length){
            setGameOver(true);
          }

          flag && setScore(score+1)
          return newIndex;         
        }) 
        setFlag(false);       
      }

      let percentScore = ()=>{
        let marks = (score/index)*100;
        marks = marks.toFixed(2);

        return `${marks}% Percent Score`
      }

  return (
    <>
    <div className="main-container">
      {!gameOver ?(
        <>
      <Header score={score} noq ={index} startGame={startGame}/>    
      <Screen ques = {ques} index={index} setScore={setScore} locked={locked} setLocked={setLocked} setFlag={setFlag}/>
      <Footer nextQuestion={nextQuestion} index={index} locked={locked} />
      </>
      ):
      (<>
              <div className='scorecard'>
                  <h1>{score} correct</h1>
                  <h4>out of</h4>                  
                  <h1>{quizQuestions.length} questions</h1>
              </div>
                <h2 id="ps">{percentScore()}</h2>
              <button id="restart" onClick={startGame}>Play Again</button>
      </>)
      }
    </div>
    </>
  )
}

export default App
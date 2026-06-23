import React, { useState, useEffect } from 'react'
import './Screen.css'

const Screen = ({ques,index,setScore,setLocked,locked,setFlag}) => {
  if (!ques) {
    return (<div className="display-block">
        <div className="question-block">
              <p></p>
        </div>

        <div className="options-block">
          
            <div className="options option-{i+1}"></div>
            <div className="options option-{i+1}"></div>
            <div className="options option-{i+1}"></div>
            <div className="options option-{i+1}"></div>         
            
        </div>
       </div>)
  }
    let [selected, setSelected] = useState(""); 
    let [wrong, setWrong] = useState("");
    
  // console.log(index);
   useEffect(() => {
                  setSelected("");
                  setWrong("");
                  setLocked(false);
        }, [ques]);

  let checkAnswer = (i)=>{
    
    if(ques.options[i]===ques.answer){
    selected===""?setSelected(i):setSelected("");
    setLocked(true);
    setFlag(true);
    }else{
      wrong===""?setWrong(i):setWrong("");
      setLocked(true);
      ques.options.map((item,i)=>{
        if(ques.options[i]===ques.answer){
          selected===""?setSelected(i):setSelected("");
        }
      })
    }
  }
      
  return (
    <>
       <div className="display-block">
        <div className="question-block">
              <p>Question {parseInt(index)+1} - {ques.question}</p>
        </div>

        <div className="options-block">
          {ques.options && ques.options.map((opt,i)=>(
            <div key ={i} onClick={()=>(!locked)&&checkAnswer(i)} className={`options ${selected === i?'selected':''} ${wrong === i?'wrong':''}`}>{opt}</div>
          ))}
            
        </div>
       </div>
    </>
  )
}

export default Screen
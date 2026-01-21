

import './App.css';

function App() {

  //Print "Hello after 2 seconds" using setTimeout.
  // setTimeout(() => {
  //       console.log("hello");
  //     }, 2000);
  

  //     //9. Create a promise that resolves with "Success" after 1 second.
  //     let mypromise=new Promise((myresolve, myreject) => {
  //       setTimeout(function()  {
  //         myresolve("success");
  //       },1000)
        
  //     })
  //     mypromise.then((result) => {
  //     console.log(result); 
  //   });


  const QuestionList=[
    {
      question: "Store two numbers and print the bigger one",
      answer:"53"
    },
    {
      question:"Check if a number is positive, negative, or zero.",
      answer:"positive"
    },
    {
      question:"Using a for loop, print numbers from 1 to 5.",
      answer:"12345"
    },
    {
      question:"Find the sum of all numbers in an array [1, 2, 3, 4].",
      answer:"10"
    },
    {
      question:"Create a function that returns Even or Odd for a given number.",
      answer:"even"
    },

    {
      question:"Count how many times the letter a appears in the string javascript",
      answer:"2"
    },
    {
      question:"Create an object user with name and age and print them.",
      answer:"name:mili, age:21"
    },

    {
      question:"Print Hello after 2 seconds using setTimeout.",
      answer:"Hello"
    },
    {
      question:"Create a promise that resolves with Success after 1 second.",
      answer:"Success"
    },
    {
      question:"q342.",
      answer:"234gitgi"

    }
    

  ];



  
  return (
    <div className="App">
      <h1 className="center"> Question List</h1>

    {
      QuestionList.map((item,index)=>(
        <div className="qa-box" key={index}>
          <h3>Q: {item.question}</h3>
          <p> A : {item.answer}</p>
          </div>
      )

      )
    }
    

    </div>
  );
}

export default App;

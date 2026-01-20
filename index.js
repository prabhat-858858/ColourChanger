
//GET RANDOM COLOUR;
const getRandomColour=function(){
   const hex="0123456789ABCDEF";
   let colour="#";
    
   for(let i=0;i<6;i++){
        colour+=hex[Math.floor(Math.random()*16)];
   }

   return colour;
  }
  let intervalId=null;
  function StartChangingColour(){
      if(intervalId!==null)return;
        let changeColour=function(){
          document.body.style.backgroundColor=getRandomColour();
        }
        intervalId= setInterval(changeColour,2000);
  }

  function stopChangingColour(){
    clearInterval(intervalId);
    intervalId=null;
  }
   document.querySelector('#start').addEventListener("click",StartChangingColour);
   document.querySelector('#stop').addEventListener("click",stopChangingColour);

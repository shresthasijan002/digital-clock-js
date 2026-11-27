setInterval(()=>{
    let time=new Date();
// targetting the element of the html h1 from js usig dom  
let element = document.querySelector('.clock');

// making object 
    const options = {
    
        hour:'2-digit',
        minute:'2-digit',
        second:'2-digit',
    }
   
       // console the time with the object in 2 digits default the hour is in one digit for single values 
    // console.log(time.toLocalTimeString('en-US',option))
// printing the actual time in the html 
     element.textContent= time.toLocaleTimeString('en-US',options)
},1000);
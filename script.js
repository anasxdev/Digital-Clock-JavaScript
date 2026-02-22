 const time = document.getElementById('time');
 const timeformet =document.getElementById('timeformet');
 document.addEventListener('DOMContentLoaded',()=>{
    setInterval(showtime, 1000);
 })

 const showtime = ()=>{
    let date = new Date();

    let hr = date.getHours();
    let minu = date.getMinutes();
    let secs = date.getSeconds();

    hr = hr<10 ? `0${hr}` : hr;
    minu = minu<10 ? `0${minu}` : minu;
    secs = secs<10 ? `0${secs}` : secs;
    
    
   time.innerHTML = `${hr} : ${minu} : ${secs}`;
   timeformet.innerHTML = hr>12 ? "PM" : "AM";
 }
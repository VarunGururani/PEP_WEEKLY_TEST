
window.addEventListener('DOMContentLoaded', () => {

    
    const mainHeader = document.getElementById('heading');

    
    mainHeader.textContent = "Welcome to JavaScript DOM Manipulation";

   
    mainHeader.style.color = "#ffffff"; 

    
    mainHeader.style.backgroundColor = "#4a90e2"; 

    
    mainHeader.style.textAlign = "center";

    
    mainHeader.classList.add('main-heading');

    console.log("Heading successfully manipulated!");
});
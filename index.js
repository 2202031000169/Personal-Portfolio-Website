document.addEventListener("DOMContentLoaded", function(){

// For Resume Button

document.getElementById("Resume").addEventListener("click", function(){
    const link = document.createElement("a");
    link.href = "PSR Resume.pdf";
    link.download = "PSR Resume.pdf";
    link.click();
});
});



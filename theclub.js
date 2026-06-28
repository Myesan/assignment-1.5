let vip = document.getElementById("vipInput").checked; 
let age = document.getElementById("ageInput").value; 
document.getElementById("enterBtn").onclick=function(){
    vip = document.getElementById("vipInput").checked; 
    age = document.getElementById("ageInput").value; 
    
    if (vip){
        alert("Welcome in my best VIP customer :)")
    }
    
    else if (age >= 18) {
      alert("Access granted!");
    }
    else {
        alert("Access denied!");
    }

}
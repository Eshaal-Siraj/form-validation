function validation(){
    var userName=document.getElementById("name").value.trim();
      var userEmail=document.getElementById("email").value.trim().toLowerCase();
    var userPass=document.getElementById("password").value.trim().toLowerCase();
  if(userName===""){
    alert("user name cannot be empty");
    return;
  }
    else if(userEmail===""){
    alert("user email cannot be empty");
    return;
  }
  else if(userPass===""){
    alert("user password cannot be empty");
    return;
  }
        else{
            if(
(        userPass.includes("@")||
    userPass.includes("#")||
userPass.includes("$")
)     &&
    (   userEmail.includes("@")||
    userEmail.includes("#")||
userEmail.includes("$"))

){
    alert("form succesfully submited !all ok");
return;}
else{
alert("special characters are missing");

}
}
}

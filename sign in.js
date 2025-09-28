let usernameRef = document.getElementById("username");
let passwordRef = document.getElementById("password");
let submitBtn = document.getElementById("submit");


let isUsernameValid=() =>{
    const usernameRegex =/^[a-z][a-z0-9]{3,32}/gi;
    return usernameRegex.test(usernameRef.value);

}
let ispasswordValid=()=>{
    const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/gm;
    return passwordRegex.test(passwordRef.value);
};
usernameRef.addEventListener("input",()=>{
    if(!isUsernameValid()) {
        messageRef.style.csstext=
        "border-color: #150f0fff; background-color: #670303ff;"
    }else{
        usernameRef.style.csstext=
        "border-color:#34bd34; background-color: #292b29ff";
    }
});
passwordRef.addEventListener("input",()=>{
    if(!ispasswordValid()){
        massageRef.style.visibility="hidden";
        passwordRef.style.cssText=
        "border-color: #fe2e2e; background-color: #ffc2c2;"
    } else{
        passwordRef.style.csstext=
        "border-color:#34bd34; background-color: #c2ffc2";
    }
});
submitBtn.addEventListener("mouseover",()=>{
    if(!isUsernameValid() || !ispasswordValid()) {
        let containerRect = document
        .querySelector(".user-box")
        .getBoundingClientRect();
        let submitRect= submitBtn.getBoundingClientRect();
        let offset= submitRect.left-containerRect.left;
        console.log(offset);
     
       
       
    }
});




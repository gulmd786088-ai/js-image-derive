var signupForm = document.querySelector(".signup-form");
var allSignupInput = signupForm.querySelectorAll("INPUT");
var loginForm = document.querySelector(".login-form");
var allLoginInput = loginForm.querySelectorAll("input");

// start signup coding
signupForm.onsubmit = function(e){
    e.preventDefault();
    registerFunc();
}

const registerFunc = () =>{
    if(localStorage.getItem(allSignupInput[2].value) == null){
        var userData = {
            f_name : allSignupInput[0].value,
            l_name : allSignupInput[1].value,
            username : allSignupInput[2].value,
            password : allSignupInput[3].value,
            mobile : allSignupInput[4].value
        }
        localStorage.setItem(allSignupInput[2].value,JSON.stringify(userData));
        swal("Good job!", "Registratio Done !", "success");
        signupForm.reset('');
    }else{
        swal("Already Exist !", "Please chcnge the username !", "warning");
    }
}

// start login coding
loginForm.onsubmit = function(e){
    e.preventDefault();
    loginFunc();
}

const loginFunc = () =>{
    if(allLoginInput[0].value && allLoginInput[1].value != ""){
        if(localStorage.getItem(allLoginInput[0].value) != null){
            var data = JSON.parse(localStorage.getItem(allLoginInput[0].value));
            if(allLoginInput[1].value == data.password){
                sessionStorage.setItem("username",allLoginInput[0].value);
                window.location = "profile/profile.html";
            }else{
                swal("Password not match !", "Please do registration fiest !", "warning");
            }
        }else{
            swal("Username not match !", "Please do registration fiest !", "warning");
        }
    }else{
        swal("Empty Field !", "Please fill all the data !", "warning");
    }
}
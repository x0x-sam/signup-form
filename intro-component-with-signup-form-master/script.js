//variables for the inputs
const firstName = document.getElementById("firstname")
const lastName = document.getElementById("lastname")
const email = document.getElementById("email")
const password = document.getElementById("password")

//variables for the error messages
const firstNameError = document.getElementById("errormsg-firstname")
const lastNameError = document.getElementById("errormsg-lastname")
const emailError = document.getElementById("errormsg-email")
const passwordError = document.getElementById("errormsg-password")

function validateFirstname(){
    const firstInput = firstName.value;
    
    if(firstInput.length === 0){
        firstNameError.innerHTML = "Firstname cannot be empty";
        return false;
    }
    return true;
};

function validateLastname(){
    const lastInput = lastName.value;

    if(lastInput.length === 0){
        lastNameError.innerHTML="Lastname cannot be empty"
        return false;
    }
    return true;
};

function validateEmail(){
    const emailInput = email.value;
    if(emailInput.length === 0){
        emailError.innerHTML="Email cannot be empty"
        return false;
    }
    return true;
};

function validatePassword(){
    const passwordInput = password.value;
    if(passwordInput.length === 0){
        passwordError.innerHTML="Password cannot be empty"
        return false;
    }
    return true;
};

function btnActive(){
 if ( validateFirstname()==false && validateLastname()== false && validatePassword()==false && validateEmail()==false || validateFirstname()==false || validateLastname()== false || validatePassword()==false || validateEmail()==false){
    const btn = document.getElementById("submit");    
    // return validateFirstname()==false && validateLastname()== false && validatePassword()==false && validateEmail()==false
        return btn.disabled=true;
    }
    document.getElementById("success").innerHTML="Successful Validation"
    return btn.disabled = false;
}

let SignInBtn = document.querySelector(".signinbtn")
let SignUpBtn = document.querySelector(".signupbtn")
let User = document.querySelector(".user")
let Sign = document.querySelector(".sign")
let Text = document.querySelector(".text")

SignInBtn.addEventListener('click' , ()=> {

    SignUpBtn.classList.add('off');
    SignInBtn.classList.remove('off');
    User.style.maxHeight = '0';
    Sign.innerHTML = 'SIGN UP';
    Text.innerHTML = 'I Dont Have Any Account';

})
SignUpBtn.addEventListener('click' , ()=> {

    SignUpBtn.classList.remove('off');
    SignInBtn.classList.add('off');
    User.style.maxHeight = '60px';
    Sign.innerHTML = 'SIGN IN';
    Text.innerHTML = 'I Have Already an Account ';

})



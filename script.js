
const form =document.getElementById('form');
const username =document.getElementById('username');
const email =document.getElementById('email');
const pass =document.getElementById('pass');
const cpass =document.getElementById('cpass');

form.addEventListener('submit' , e => {
    e.preventDefault();

    validcheak();
})

const seterror = (Element , message) => {
    const inputcon = Element.parentElement;
    const errormsg = inputcon.querySelector('.error');

    errormsg.innerText= message;
    inputcon.classList.add('red');
    inputcon.classList.remove('green');
}

const setsuccess = (Element , message) => {
    const inputcon = Element.parentElement;
    const errormsg = inputcon.querySelector('.error');

    errormsg.innerText= '';
    inputcon.classList.add('green');
    inputcon.classList.remove('red');


}

const isEmail = email => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

const validcheak =  () => {

    const usernameval = username.value.trim();
    const emailval = email.value.trim();
    const passval = pass.value.trim();
    const cpassval = cpass.value.trim();

    if(usernameval == '') {

        seterror(username , '*All section must be filled');

    }
    else if (usernameval.length <= 6) {
        seterror(username , '*username must be 6 char')
    }
    else{
        setsuccess(username);
    }

    if(emailval == '') {

        seterror(email , '*All section must be filled');

    }
    else if (!isEmail(emailval)){
        seterror(email ,'Email is not correct');
    }
    else{
        setsuccess(email)
    }

    if(passval == '') {
        seterror(pass , '*All section must be filled');
    }
    else if(passval.length <= 8) {
        seterror(pass, '*password must be 8 char');
    }
    else {
        setsuccess(pass);
    }

    if(cpassval == '') {

        seterror(cpass , '*All section must be filled');
    }
    else if (passval != cpassval) {
        seterror(cpass , 'password does not match')
    }
    else{
        setsuccess(cpass)
    }








}

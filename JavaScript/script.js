let inpValue = document.querySelectorAll("input");

let btn = document.querySelector(".btn");

btn.addEventListener("click", function (e) {
    e.preventDefault();
  inpValue.forEach((ele) => {
      ele.classList.remove("error");
    //Remove Classes before check
    ele.parentElement.classList.remove("first-error");
    ele.parentElement.classList.remove("last-error");
    ele.parentElement.classList.remove("password-error");

      let value = ele.value;
    // check if input is empty
    if (value === "") {
      ele.classList.add("error");
      if (ele.parentElement.classList.contains("first-name")) {
        ele.parentElement.classList.add("first-error");
      } else if (ele.parentElement.classList.contains("last-name")) {
        ele.parentElement.classList.add("last-error");
      } else if (ele.parentElement.classList.contains("password")) {
        ele.parentElement.classList.add("password-error");
      }
    } else {
      console.log("done");
      }
    // Check Email Validaiton
    let email = document.querySelector(".emailInp");
    let emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i; //check email is validat by Regular expression ساعدني شات جيبيتيه في كتابته
    emailReg.test(email);
    console.log(emailReg.test(email.value));
    if (emailReg.test(email.value)) {
      email.parentElement.classList.remove("email-error");
    } else {
      email.parentElement.classList.add("email-error");
      email.classList.add("error");
    }
  });
});

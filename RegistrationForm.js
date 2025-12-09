let fullName = document.querySelector("#full-name");
let userName = document.querySelector("#username");
let email = document.querySelector("#email");
let phoneNumber = document.querySelector("#phoneNumber");
let DOB = document.querySelector("#date-of-birth");
let empAddress = document.querySelector("#emp-address");
let empSalary = document.querySelector("#emp-salary");
let password = document.querySelector("#password");
let confPassword = document.querySelector("#conf-password");
let btnRegister = document.querySelector(".btnRegister");
let errFullName = document.querySelector("#err-full-name");
let errUserName = document.querySelector(".errUserName");
let errEmail = document.querySelector(".errEmail");
let errPhoneNo = document.querySelector(".errPhoneNo");
let errDOB = document.querySelector(".errDOB");
let errempAddress = document.querySelector(".errempAddress");
let errempSalary = document.querySelector(".errempSalary");
let errPassword = document.querySelector(".errPassword");
let errCnfPassword = document.querySelector(".errCnfPassword");
let eyeIcon = document.querySelector(".pasword");
let conPassword = document.querySelector(".conPassword");
let genderRadios = document.querySelectorAll("input[name='gender']");
let errGenderMsg = document.querySelector(".errGenderMsg");
const id = window.location.href.split("?")[1];

let URL = "http://localhost:3000/Employee";

// Check Full Name Function Validity Start
let FullNameValidity = /^[A-Z][a-z]+(?: [A-Z][a-z]+)+$/;
function checkfullName() {
  if (fullName.value.trim() === "") {
    errFullName.innerText = "*Field is required";
    errFullName.style.color = "red";
    return false;
  } else if (!FullNameValidity.test(fullName.value)) {
    errFullName.innerText =
      "Please enter a valid full name (at least two words, letters only)";
    errFullName.style.color = "red";
    return false;
  } else {
    errFullName.innerText = "";
    errFullName.style.color = "";
    return true;
  }
}
// Check Full Name Function End
// Check UserName Function Validity Start
let userNameValidity =
  /^(?=(?:.*[a-z]){2,})(?=.*[A-Z])(?=(?:.*\d){2,})[A-Za-z\d]+$/;
function checkUserName() {
  if (userName.value.trim() === "") {
    errUserName.innerText = "*Field is required";
    errUserName.style.color = "red";
    return false;
  } else if (!userNameValidity.test(userName.value)) {
    errUserName.innerText =
      "use at least One Uppercase & two lowercase letters, two digits";
    errUserName.style.color = "red";
    return false;
  } else {
    errUserName.innerText = "";
    errUserName.style.color = "";
    return true;
  }
}
// Check UserName Function End
// Check Email UpperCase Function Validity Start
let checkEmailUppercase = /[A-Z]+/;
function emailUpperCase() {
  if (email.value.trim() === "") {
    errEmail.innerText = "Can't be empty";
    errEmail.style.color = "red";
    return false;
  } else if (!checkEmailUppercase.test(email.value)) {
    errEmail.innerText = "Email must have uppercase letter (A-Z)";
    errEmail.style.color = "red";
    return false;
  } else {
    errEmail.innerText = "";
    errEmail.style.color = "";
    return emailaLowercase();
  }
}
// Check Email UpperCase Function End

// Check Email Lowercase Function Validity Start
let checkEmaillowercase = /[a-z]+/;
function emailaLowercase() {
  if (email.value.trim() === "") {
    errEmail.innerText = "Can't be empty";
    errEmail.style.color = "red";
    return false;
  } else if (!checkEmaillowercase.test(email.value)) {
    errEmail.innerText = "Email must contain Lowercase letter (a-z)";
    errEmail.style.color = "red";
    return false;
  } else {
    errEmail.innerText = "";
    errEmail.style.color = "";
    return emailaNo();
  }
}
// Check Email Lowercase Function End

//Check Email Digit or Number Function Validity Start
let checkEmaillNo = /[0-9]+/;
function emailaNo() {
  if (email.value.trim() === "") {
    errEmail.innerText = "Can't be empty";
    errEmail.style.color = "red";
    return false;
  } else if (!checkEmaillNo.test(email.value)) {
    errEmail.innerText = "Email must contain Digits (0-9)";
    errEmail.style.color = "red";
    return false;
  } else {
    errEmail.innerText = "";
    errEmail.style.color = "";
    return emailaSymbol();
  }
}
//Check Email Digit or Number Function End

// Check Email @ Symbol Function Validity Start
let checkEmaillSymbol = /(?=[^@]+@[^@]+$)/;
function emailaSymbol() {
  if (email.value.trim() === "") {
    errEmail.innerText = "Can't be empty";
    errEmail.style.color = "red";
    return false;
  } else if (!checkEmaillSymbol.test(email.value)) {
    errEmail.innerText = "Symbol @ is required";
    errEmail.style.color = "red";
    return false;
  } else {
    errEmail.innerText = "";
    errEmail.style.color = "";
    return emailaDot();
  }
}
// Check Email @ Symbol Function End

// Check Email Dot(.) Symbol Function Validity Start
let checkEmaillDot = /[\.]/;
function emailaDot() {
  if (email.value.trim() === "") {
    errEmail.innerText = "Can't be empty";
    errEmail.style.color = "red";
    return false;
  } else if (!checkEmaillDot.test(email.value)) {
    errEmail.innerText = "Symbol . (Dot) is required";
    errEmail.style.color = "red";
    return false;
  } else {
    errEmail.innerText = "";
    errEmail.style.color = "";
    return emailaDomain();
  }
}
// Check Email Dot(.) Symbol Function End

// Check Email Domain e.g org, edu Function Validity Start
let checkEmaillDomain = /[a-z]{2,3}$/;
function emailaDomain() {
  if (email.value.trim() === "") {
    errEmail.innerText = "Can't be empty";
    errEmail.style.color = "red";
    return false;
  } else if (!checkEmaillDomain.test(email.value)) {
    errEmail.innerText = "Domain must have required";
    errEmail.style.color = "red";
    return false;
  } else {
    errEmail.innerText = "";
    errEmail.style.color = "";
    return true;
  }
}
// Check Email Domain Function End

// Check Phone Number Function Validity Start
let phoneNoValidity = /^\+?[1-9][0-9]{7,14}$/;
function checkPhoneNumber() {
  if (phoneNumber.value.trim() === "") {
    errPhoneNo.innerText = "*Phone Number is required";
    errPhoneNo.style.color = "red";
    return false;
  } else if (!phoneNoValidity.test(phoneNumber.value)) {
    errPhoneNo.innerText =
      "Please enter a valid phone number (digits only,without Start 0 digit, optional +, 8 to 15 digits).";
    errPhoneNo.style.color = "red";
    return false;
  } else {
    errPhoneNo.innerText = "";
    errPhoneNo.style.color = "";
    return true;
  }
}
// Check Phone Number Validity Function End

// DOB Function Start
function checkDOB() {
  if (DOB.value.trim() === "") {
    errDOB.innerText = "*Field is required";
    errDOB.style.color = "red";
    return false;
  } else {
    errDOB.innerText = "";
    errDOB.style.color = "";
    return true;
  }
}
// DOB Function End

// Check Employee Address Function Start
function checkempAddress() {
  if (empAddress.value.trim() === "") {
    errempAddress.innerText = "Can't be empty";
    errempAddress.style.color = "red";
    return false;
  } else {
    errempAddress.innerText = "";
    errempAddress.style.color = "";
    return true;
  }
}
// Check Employee Address Function End

// Check Employee Salary Function Start
let empSalaryValidity = /^(?!0+(?:\.0+)?$)\d+(?:\.\d{1,2})?$/;
function checkempSalary() {
  if (empSalary.value.trim() === "") {
    errempSalary.innerText = "*Field is required";
    errempSalary.style.color = "red";
    return false;
  } else if (!empSalaryValidity.test(empSalary.value)) {
    errempSalary.innerText =
      "positive number, up to 2 decimals, cannot be zero";
    errempSalary.style.color = "red";
    return false;
  } else {
    errempSalary.innerText = "";
    errempSalary.style.color = "";
    return true;
  }
}
// Check Employee Salary Function End

// Password Lowercase Function Start
let passwordLowercase = /(?=.*[a-z])/;
function checkPasswordLowerCase() {
  if (password.value.trim() === "") {
    errPassword.innerText = "Can't be empty";
    errPassword.style.color = "red";
    return false;
  } else if (!passwordLowercase.test(password.value)) {
    errPassword.innerText = "Password must have one Lowercase Letter(a-z)";
    errPassword.style.color = "red";
    return false;
  } else {
    errPassword.innerText = "";
    errPassword.style.color = "";
    return checkPasswordUpperCase();
  }
}
// Password Lowercase Function End

// Password Uppercase Function Start
let passwordUppercase = /(?=.*[A-Z])/;
function checkPasswordUpperCase() {
  if (password.value.trim() === "") {
    errPassword.innerText = "Can't be empty";
    errPassword.style.color = "red";
    return false;
  } else if (!passwordUppercase.test(password.value)) {
    errPassword.innerText = "Password must have one Uppercase Letter(A-Z)";
    errPassword.style.color = "red";
    return false;
  } else {
    errPassword.innerText = "";
    errPassword.style.color = "";
    return checkPasswordDigit();
  }
}
// Password Uppercase Function End

// Check Password Digit Function Start
let passwordDigit = /(?=.*\d)/;
function checkPasswordDigit() {
  if (password.value.trim() === "") {
    errPassword.innerText = "Can't be empty";
    errPassword.style.color = "red";
    return false;
  } else if (!passwordDigit.test(password.value)) {
    errPassword.innerText = "Password must have one Digit(0-9)";
    errPassword.style.color = "red";
    return false;
  } else {
    errPassword.innerText = "";
    errPassword.style.color = "";
    return checkPasswordSpecialCharacter();
  }
}
// Check Password Digit Function End

// Check Password Special Character Function Start
let passwordSpecialCharacter = /(?=.*[^A-Za-z0-9])/;
function checkPasswordSpecialCharacter() {
  if (password.value.trim() === "") {
    errPassword.innerText = "Can't be empty";
    errPassword.style.color = "red";
    return false;
  } else if (!passwordSpecialCharacter.test(password.value)) {
    errPassword.innerText = "Password must have one Special Character";
    errPassword.style.color = "red";
    return false;
  } else {
    errPassword.innerText = "";
    errPassword.style.color = "";
    return checkPasswordLength();
  }
}
// Check Password Special Character Functionn End

// Check Password Length Function Start
let passwordLength = /.{8,}/;
function checkPasswordLength() {
  if (password.value.trim() === "") {
    errPassword.innerText = "Can't be empty";
    errPassword.style.color = "red";
    return false;
  } else if (!passwordLength.test(password.value)) {
    errPassword.innerText = "At least 8 character required";
    errPassword.style.color = "red";
    return false;
  } else {
    errPassword.innerText = "";
    errPassword.style.color = "";
    return true;
  }
}
// Check Password Length Function End

// Check Confirm Password Function Start
function checkPasswordConfirm() {
  if (confPassword.value.trim() === "") {
    errCnfPassword.innerText = "Please confirm your password";
    errCnfPassword.style.color = "red";
    return false;
  } else if (password.value !== confPassword.value) {
    errCnfPassword.innerText = "Passwords do not match.";
    errCnfPassword.style.color = "red";
    return false;
  } else {
    errCnfPassword.innerText = "";
    errCnfPassword.style.color = "";
    return true;
  }
}
// Check Confirm Password Function End
// Gender Function Start
function Gender() {
  let selected = false;

  genderRadios.forEach((radio) => {
    if (radio.checked) {
      selected = true;
    }
  });

  if (!selected) {
    errGenderMsg.innerText = "Select Gender";
    errGenderMsg.style.color = "red";
    return false;
  } else {
    errGenderMsg.innerText = "";
    errGenderMsg.style.color = "";
    return true;
  }
}
// Gender Function End

// get Selected Gender function Start
function getSelectedGender() {
  let selectedValue = "";
  genderRadios.forEach((radio) => {
    if (radio.checked) {
      selectedValue = radio.value;
    }
  });
  return selectedValue;
}
// get Selected Gender function End

// Show Password Using AddEventListener
eyeIcon.addEventListener("click", () => {
  if (password.type === "password") {
    password.type = "text";
  } else {
    password.type = "password";
  }
});

// Show Confirm Password Using AddEvntListener
conPassword.addEventListener("click", () => {
  if (confPassword.type === "password") {
    confPassword.type = "text";
  } else {
    confPassword.type = "password";
  }
});

// Post Data Function Start
async function postData(creatPost) {
  let response = await fetch(URL, {
    method: "POST",
    body: JSON.stringify(creatPost),
  });
  fullName.value = "";
  userName.value = "";
  email.value = "";
  phoneNumber.value = "";
  DOB.value = "";
  empAddress.value = "";
  genderRadios.value = "";
  empSalary.value = "";
  password.value = "";
  confPassword.value = "";

  creatPost.fullname = "";
  creatPost.userName = "";
  creatPost.email = "";
  creatPost.phoneNumber = "";
  creatPost.DOB = "";
  creatPost.empaddress = "";
  creatPost.gender = "";
  creatPost.empsalary = "";
  creatPost.password = "";
  creatPost.confPassword = "";
}
function validateAll() {
  let v1 = checkfullName();
  let v2 = checkUserName();
  let v3 = emailUpperCase();
  let v4 = checkPhoneNumber();
  let v5 = checkDOB();
  let v6 = checkempAddress();
  let v7 = checkempSalary();
  let v8 = checkPasswordLowerCase();
  let v9 = checkPasswordConfirm();
  let v10 = Gender();

  return v1 && v2 && v3 && v4 && v5 && v6 && v7 && v8 && v9 && v10;
}

// Register Button AddEventListener Code Start
btnRegister.addEventListener("click", (evt) => {
  evt.preventDefault();

  if (!validateAll()) {
    console.log("Form has errors. Not saving!");
    return;
  }

  window.location.href = "viewUsersData.html";

  let creatPost = {
    fullname: fullName.value,
    userName: userName.value,
    email: email.value,
    phoneNumber: phoneNumber.value,
    DOB: DOB.value,
    empaddress: empAddress.value,
    gender: getSelectedGender(),
    empsalary: empSalary.value,
    password: password.value,
    confPassword: confPassword.value,
  };

  if (id) {
    updateData(id, creatPost);
  } else {
    postData(creatPost);
  }
});
// Register Button AddEventListener Code End

// API Hit Data Function Start
async function apiData(id) {
  let response = await fetch(`${URL}/${id}`);
  let fetchData = await response.json();
  fullName.value = `${fetchData.fullname}`;
  userName.value = `${fetchData.userName}`;
  email.value = `${fetchData.email}`;
  phoneNumber.value = `${fetchData.phoneNumber}`;
  DOB.value = `${fetchData.DOB}`;
  empAddress.value = `${fetchData.empaddress}`;
  genderRadios.value = `${fetchData.gender}`;
  empSalary.value = `${fetchData.empsalary}`;
  password.value = `${fetchData.password}`;
  confPassword.value = `${fetchData.confPassword}`;
  console.log(fetchData);
}

// Update Data Function Start
async function updateData(id, creatPost) {
  let response = await fetch(`${URL}/${id}`, {
    method: "PUT",
    body: JSON.stringify(creatPost),
  });
}

if (id) {
  apiData(id);
}

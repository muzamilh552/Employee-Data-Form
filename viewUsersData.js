let URL = "http://localhost:3000/Employee";
let tableBody = document.querySelector(".tableBody");

// Get User Data Function Start
async function getUser() {
  let response = await fetch(URL);
  let fetchData = await response.json();
  for (const data of fetchData) {
    let tableRow = document.createElement("tr");
    let userId = document.createElement("td");
    let fullName = document.createElement("td");
    let userName = document.createElement("td");
    let email = document.createElement("td");
    let phNumber = document.createElement("td");
    let DOB = document.createElement("td");
    let empAddress = document.createElement("td");
    let empGender = document.createElement("td");
    let empSalary = document.createElement("td");
    let tax = document.createElement("td");
    let Icon = document.createElement("td");
    let trashIcon = document.createElement("td");
    userId.innerText = data.id;
    fullName.innerText = data.fullname;
    userName.innerText = data.userName;
    email.innerText = data.email;
    phNumber.innerText = data.phoneNumber;
    DOB.innerText = data.DOB;
    empAddress.innerText = data.empaddress;
    empGender.innerText = data.gender;
    empSalary.innerText = data.empsalary;
    tax.innerText = data.empsalary / 10;
    Icon.innerHTML = `<a href="./index.html?${data.id}"><i class="fa-regular fa-pen-to-square" ></i>
</a>`;
    trashIcon.innerHTML = `<i class="fa-solid fa-trash"></i>`;
    tableRow.appendChild(userId);
    tableRow.appendChild(fullName);
    tableRow.appendChild(userName);
    tableRow.appendChild(email);
    tableRow.appendChild(phNumber);
    tableRow.appendChild(DOB);
    tableRow.appendChild(empAddress);
    tableRow.appendChild(empGender);
    tableRow.appendChild(empSalary);
    tableRow.appendChild(tax);
    tableRow.appendChild(Icon);
    tableRow.appendChild(trashIcon);

    trashIcon.addEventListener("click", () => {
      deleteData(data.id);
    });
    Icon.addEventListener("click", () => {});
    tableBody.append(tableRow);
  }
}

// Deleta Data Function Start
async function deleteData(id) {
  let response = await fetch(`${URL}/${id}`, {
    method: "DELETE",
  });
}

// Get User Function Call
getUser();

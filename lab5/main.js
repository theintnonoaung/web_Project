const loadButton = document.querySelector("#loadButton");
const searchInput = document.querySelector("#searchInput");
const statusMessage = document.querySelector("#statusMessage");
const resultCount = document.querySelector("#resultCount");
const userList = document.querySelector("#userList");


console.log("Start");

setTimeout(() => {
    console.log("Timer finished");
}, 2000);

console.log("End");

// 2000ms => Start
//         End
//         Timmer finished (appears about 2 seconds later)

// 0ms => Start
//         End
//         Timmer finished (still appears after "End")


function delayedTask(name, delay, callback){
    console.log(`${name} started`);

    setTimeout(() =>{
        console.log(`${name} finished`);
        callback();
    }, delay);
}
function allDone(){
    console.log("All tasks are done.");
}

delayedTask("Loading data", 1500, allDone);

delayedTask("Second Task", 1000, () => {
    console.log("Callback executed.")
});

function simulateRequest(success){
    return new Promise((resolve, reject) => {
        setTimeout(() =>{
            if(success) {
                resolve ("Operation successful!");
            }
            else{
                reject("Operation failed!");
            }
        }, 1000);
    });
}
// console.log(simulateRequest(true));


// simulateRequest(true).then((result) =>{
//     console.log(result);
// }).catch((error) =>{
//     console.log(error.message);
// }).finally(() =>{
//     console.log("Request completed");
// });

// simulateRequest(false).then((result) =>{
//     console.log(result);
// }).catch((error) =>{
//     console.log(error.message);
// }).finally(() =>{
//     console.log("Request completed");
// });

function connectServer(){
    return new Promise((resolve) =>{
        setTimeout(() =>{
            resolve("Connected to server!");
        }, 500);
    });
}

function requestUserData(){
    return new Promise((resolve) => {
        setTimeout(() =>{
            resolve("User data received");
        }, 800);
        
    });
}

function preparePage(){
    return new Promise((resolve) => {
        setTimeout(() =>{
            resolve("Page ready");
        }, 300);
        
    });
}

// connectServer()
//  .then((message) => {
//  console.log(message);
//  return requestUserData();
//  })
//  .then((message) => {
//  console.log(message);
//  return preparePage();
//  })
//  .then((message) => {
//  console.log(message);
//  })
//  .catch((error) => {
//  console.log(error.message);
//  });


 async function startApplication() {
    try {
        const message1 = await connectServer();
        console.log(message1);
        
        const message2 = await requestUserData();
        console.log(message2);
       
        const message3 = await preparePage();
        console.log(message3);

    } catch (error) {
        console.log(error.message);
    } finally {
        console.log("Startup sequence finished");
    }
}
// startApplication();


async function fetchUsers() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    if(!response.ok){
        throw new Error(`HTTP error: ${response.status}`);
    }

    const users = await response.json();
    return users;
}

// fetchUsers().then((users) => console.log(users))
// .catch((error) => console.log(error.message));

function renderUsers(data){
    userList.innerHTML ="";

    for(const user of data){
        const div = document.createElement("div");
        div.classList.add("user-card");
        div.textContent = `${user.name} - ${user.email} - ${user.address.city}`;
        userList.appendChild(div);
        resultCount.textContent = `Showing ${data.length} user(s)`;
    }
}

async function loadUsers() {
    statusMessage.textContent =  "Loading...";
    statusMessage.classList.add("loading");
    statusMessage.classList.remove("error");
    loadButton.disabled = true;

    try {
    allUsers = await fetchUsers();
    renderUsers(allUsers);
    statusMessage.textContent = "Data loaded";
  } catch (error) {
    statusMessage.textContent = error.message;
    statusMessage.classList.add("error");
  } finally {
    statusMessage.classList.remove("loading");
    loadButton.disabled = false;
  }

}

loadButton.addEventListener("click", loadUsers);
 
function applySearch() {
  const keyword = searchInput.value.toLowerCase();
 
  const filtered = allUsers.filter((user) => {
    return (
      user.name.toLowerCase().includes(keyword) ||
      user.email.toLowerCase().includes(keyword)
    );
  });
 
  renderUsers(filtered);
}
 
searchInput.addEventListener("input", applySearch);

//  1. CALLBACK (Synchronous)


function greet(name, callback) {
    console.log("Hello " + name);
    callback(); // run later
}

function bye() {
    console.log("Bye!");
}

// greet("Ali", bye);




//  2. CALLBACK (Asynchronous)

function processUser(name, callback) {
    console.log("Processing " + name);

    setTimeout(() => {
        console.log("Processing done");
        callback(); // runs after async task
    }, 2000);
}

function done() {
    console.log("User is ready!");
}

// processUser("Ali", done);
// console.log("I am running first");




//  3. CALLBACK HELL 


function getDataCallback(dataId, nextData) {
    setTimeout(() => {
        console.log("Data", dataId);
        if (nextData) nextData();
    }, 2000);
}

// getDataCallback(1, () => {
//     getDataCallback(2, () => {
//         getDataCallback(3);
//     });
// });



//  4. PROMISE (Basic)


function getDataPromise(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Data", dataId);
            resolve("Success"); // triggers .then()
        }, 2000);
    });
}


//  5. PROMISE CHAINING 


// getDataPromise(1)
//     .then(() => getDataPromise(2))
//     .then(() => getDataPromise(3))
//     .then(() => console.log("All Done"));



//  6. ASYNC / AWAIT (Best & Cleanest)


async function runAsync() {
    console.log("Fetching data 1");
    await getDataPromise(1);

    console.log("Fetching data 2");
    await getDataPromise(2);

    console.log("Fetching data 3");
    await getDataPromise(3);

    console.log("All Done");
}

runAsync();




//  7. REAL EXAMPLE

function apiCall() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Weather Data");
            resolve(200); // success status
        }, 2000);
    });
}

async function getWeather() {
    await apiCall(); // wait for data
}

// getWeather();
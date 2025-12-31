const {displayWelcome} = require("./functions/display_records"); // Import welcome-message from display_records.js
const {sendingRequests} = require("./functions/sending_requests"); // Import function, which sending requests, from sending_requests.js
const {addToHistory} = require("./functions/history_handler"); // Import function to write history from history_handler.js

const DomainName = process.argv[2]; // Getting Domain name from command prompt

displayWelcome(DomainName); // Displaying welcome-message

sendingRequests(DomainName); // Calling request-functions for each type of records

addToHistory(DomainName); // Adding a record to history(history.json)
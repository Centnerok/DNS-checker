const fs = require('fs');

const history_path = "./storage/history.json";

exports.addToHistory = function(DomainName){
    const currentDate = new Date();
    const record = {
            "name": DomainName,
            "date" : currentDate
        };

    if(fs.existsSync(history_path) == false){ // Check if file history.json is not exist
        fs.writeFile(history_path, JSON.stringify({}, null, 2), (err) => { // If not exist, create it
            if (err) throw err;
        });
    };

    fs.readFile(history_path, "utf-8", (err, data) => { // Parse data from history.json
        if (err) throw err;

        jsonData = JSON.parse(data);
        newKey = Object.keys(jsonData).length + 1; // If file did not exist before, newKey = 1

        jsonData[newKey] = record; // Adding a new record to parsed data

        fs.writeFile(history_path, JSON.stringify(jsonData, null, 2), (err) => { // Write updated data to history.json
            if (err) throw err;
        });
    });

};
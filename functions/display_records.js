const chalk=require("chalk").default;

displayDNSA = function(records, rrtype){
    for(let record of records){
        console.log(record["address"], `(TTL:   ${record['ttl']})`);
    };
};

displayDNSMx = function(records){
    for(let record of records){
        console.log(record["exchange"], `(PRIORITY:   ${record['priority']})`);
    };
};

displayDNSCname = function(records){
    for(let record of records){
        console.log(record);
    };
};

displayDNSTxt = function(records){
    for(let record of records){
        console.log(record[0]);
    };
};

exports.displayWelcome = function(DomainName){
    console.log("===DNS-Check for: ", chalk.green(`${DomainName}`), "===");
};

exports.displayRecords = function(records, error, rrtype){
    console.log("\n", chalk.blue(`${rrtype}`)," - records");
    if(error){
        console.log(chalk.red.bold("ERROR:     "), error);
    } else{
        if(rrtype == "A" || rrtype == "AAAA"){
            displayDNSA(records);
        } else if(rrtype == "MX"){
            displayDNSMx(records);
        } else if(rrtype == "CNAME"){
            displayDNSCname(records);
        } else if(rrtype == "TXT"){
            displayDNSTxt(records);
        }
    };
};
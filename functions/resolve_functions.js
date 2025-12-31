const dns = require("node:dns"); // Connecting DNS module
const dnsPromise = dns.promises; // Connecting promises from dns module

const displayRecords = require("./display_records");

exports.getDNSA = async function (DomainName){
    var error;

    const records = await dnsPromise.resolve4(DomainName, {ttl:true})
    .catch(err =>  error = err.message); // Making request and result writes in records
    
    displayRecords.displayRecords(records, error, "A"); // Display result
};

exports.getDNSAAAA = async function (DomainName){
    var error;

    const records = await dnsPromise.resolve6(DomainName, {ttl:true})
    .catch(err =>  error = err.message);
    
    displayRecords.displayRecords(records, error, "AAAA");
};

exports.getDNSMx = async function (DomainName){
    var error;

    const records = await dnsPromise.resolveMx(DomainName)
    .catch(err =>  error = err.message);
    
    displayRecords.displayRecords(records, error, "MX");
};

exports.getDNSCName = async function (DomainName){
    var error;

    const records = await dnsPromise.resolveCname(DomainName)
    .catch(err =>  error = err.message);
    
    displayRecords.displayRecords(records, error, "CNAME");
};

exports.getDNSTxt = async function (DomainName){
    var error;

    const records = await dnsPromise.resolveTxt(DomainName)
    .catch(err =>  error = err.message);
    
    displayRecords.displayRecords(records, error, "TXT");
};
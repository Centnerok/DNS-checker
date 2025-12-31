const resolveFunctions = require("./resolve_functions")

exports.sendingRequests = function (DomainName) {
    resolveFunctions.getDNSA(DomainName);

    resolveFunctions.getDNSAAAA(DomainName);

    resolveFunctions.getDNSMx(DomainName);

    resolveFunctions.getDNSCName(DomainName);

    resolveFunctions.getDNSTxt(DomainName);
};
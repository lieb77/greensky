var keyPair = await crypto.subtle.generateKey({
    name: "ECDSA",
    namedCurve: "P-256",
}, true, ["sign", "verify"]);
var _a = await Promise.all([keyPair.privateKey, keyPair.publicKey].map(function (key) {
    return crypto.subtle.exportKey("jwk", key);
})), privateKey = _a[0], publicKey = _a[1];
console.log("PRIVATE_JWK='".concat(JSON.stringify(privateKey), "'\nPUBLIC_JWK='").concat(JSON.stringify(publicKey), "'"));
export {};

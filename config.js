// config.js - Global Frontend Configuration
const CONFIG = {
    // Paste your Google Apps Script Web App URL here after deployment
    GAS_URL: "https://script.google.com/macros/s/AKfycbxVYkWPD0bG9NiWfiwvAunF2B54LYHLv3g0bODM9wT8e_f5R3zxOrwE9E5GPFPqDWlYfQ/exec",

    // Fallback values if GAS fails to load
    DEFAULT_USDT_ADDRESS: "0x55d398326f99059fF775485246999027B3197955",
    DEFAULT_ESCROW_CONTRACT: "0xfDcCfa8bDa8aD13AB0c3F304449152a48CAFf0c6"
};

if (typeof module !== "undefined" && module.exports) {
    module.exports = CONFIG;
} else {
    window.CONFIG = CONFIG;
}

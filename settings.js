const DEFAULT_SETTINGS = {
    targetDate: "2027-12-17T00:00:00",
    subscribers: 30,
    musicEnabled: true,
    broadcastStatus: false
};

function getSettings() {
    return JSON.parse(
        localStorage.getItem("noxSettings")
    ) || DEFAULT_SETTINGS;
}

function saveSettings(settings) {
    localStorage.setItem(
        "noxSettings",
        JSON.stringify(settings)
    );
}

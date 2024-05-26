import { useState } from 'react';

export const CAMERA_STATUS = {
    online: "online",
    offline: "offline"
}

export const PROVINCE = {
    fars: { name: "fars", center: [29.5926, 52.5836], zoom: 8 },
    tehran: { name: "tehran", center: [35.7219, 51.3347], zoom: 10 },
    semnan: { name: "semnan", center: [35.5767, 53.3949], zoom: 12 },
    qom: { name: "qom", center: [34.6977, 50.8456], zoom: 8 },
    razavi: { name: "razavi", center: [35.1020, 59.1042], zoom: 8 },
}

export const CITY = {
    shiraz: { name: "shiraz", center: [29.5926, 52.5836], zoom: 13 },
    karaj: { name: "karaj", center: [35.8439, 50.9715], zoom: 13 },
    isfahan: { name: "isfahan", center: [32.6539, 51.6660], zoom: 13 },
    qom: { name: "qom", center: [34.6416, 50.8746], zoom: 13 },
    mashhad: { name: "mashhad", center: [36.2972, 59.6067], zoom: 13 },

}

const randomCameraLocations = function () {
    const locations = [];
    for (let i = 0; i < 600; i++) {
        const province = getRandomeProvince();

        locations.push({
            coordinates: getRandomArround([32.4279, 53.6880]),
            status: getRandomStatus(),
            province: province,
            city: getRandomCity(),
        })
    }
    return locations;
}()

const useCameraLocations = () => {
    const [state, setState] = useState(randomCameraLocations);

    return state;
};


function getRandomeProvince() {
    const r = Math.floor(getRandom(0, 3));
    switch (r) {
        case 0: return PROVINCE.fars.name;
        case 1: return PROVINCE.tehran.name;
        default: return PROVINCE.semnan.name;
    }
}

function getRandomCity() {
    const r = Math.floor(getRandom(0, 3));
    switch (r) {
        case 0: return CITY.isfahan.name;
        case 1: return CITY.karaj.name;
        default: return CITY.shiraz.name;
    }
}

function getRandomArround(center) {

    return [center[0] + getRandom(-5, 5), center[1] + getRandom(-5, 5)]
}

function getRandomStatus() {
    const r = Math.floor(getRandom(0, 30));
    return r > 1 ? CAMERA_STATUS.online : CAMERA_STATUS.offline
}

function getRandom(min, max) {
    return Math.random() * (max - min) + min;
}

export default useCameraLocations;
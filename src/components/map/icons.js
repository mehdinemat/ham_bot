import L from 'leaflet';

export const markerGrayCircle = new L.Icon({
    iconAnchor: [7, 7],
    iconSize: new L.Point(15, 15),
    iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Eo_circle_grey_white_circle.svg/1024px-Eo_circle_grey_white_circle.svg.png',
});

export const markerGreenCircle = new L.Icon({
    iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/GreenRing.svg/2048px-GreenRing.svg.png',
    iconAnchor: [7, 7],
    iconSize: new L.Point(15, 15),
});

export const markerBlueCircle = new L.Icon({
    iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/White_circle_in_blue_background.svg/450px-White_circle_in_blue_background.svg.png',
    iconAnchor: [7, 7],
    iconSize: new L.Point(15, 15),
});

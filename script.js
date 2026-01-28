var map = L.map('map').setView([8.228, 124.2452], 14);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

let locations = [
    {
        name: "Iligan City",
        lat: 8.228,
        lon: 124.2452
    },
    {
        name: "Akong balay",
        lat:8.226009453179444,
        lon:124.23472747997626
    },
    {
        name: "Akong skwelahan",
        lat:8.231973284505006, 
        lon:124.23639610881207
    },
    {
        name: "tumoy sa iligan",
        lat: 8.320391302452682, 
        lon: 124.24788441942981

    },
    {
        name: "laaganan ni jenjen",
        lat:8.186113959955751, 
        lon: 124.16715295427421
    }

]
let zone= [
    {
    name:"DILIKADO",
    color:'red',
    radius: 800,
    lat:8.274125682961596, 
    lon:124.31258528030615,
    fillOpacity: 0.5
    },
    {
    name:"DILIKADO 2",
    color: 'red',
    lat:8.268433589636896, 
    lon:124.26070295310772,
    radius: 800
    }
]
locations.forEach(function(location) {
    L.marker([location.lat, location.lon]).addTo(map)
        .bindPopup(location.name)
        .openPopup();
}); 
zone.forEach(function(zone) {
    L.circle([zone.lat, zone.lon], {
        color: zone.color,radius: zone.radius,
        fillColor: zone.color,

    }).addTo(map).bindPopup(zone.name);});

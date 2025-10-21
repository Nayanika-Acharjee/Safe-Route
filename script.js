const map = L.map("map").setView([28.6139, 77.2090], 14);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "© OpenStreetMap contributors"
}).addTo(map);

// Legend
const legend = L.control({ position: "bottomright" });
legend.onAdd = function () {
  const div = L.DomUtil.create("div", "info legend");
  div.style.background = "white";
  div.style.padding = "10px";
  div.style.borderRadius = "5px";
  div.innerHTML = `
    <b>Legend</b><br>
    🔴 High harassment (unsafe)<br>
    🟠 Moderate harassment<br>
    🟢 Low harassment (safe)<br>
    🚨 Red icon = Poor lighting
  `;
  return div;
};
legend.addTo(map);

// Current location
navigator.geolocation.getCurrentPosition(
  (pos) => {
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;
    L.marker([lat, lon]).addTo(map).bindPopup("📍 You are here").openPopup();
    loadHarassmentZones();
  },
  () => loadHarassmentZones()
);

function getColor(severity) {
  if (severity >= 4) return "red";
  if (severity === 3) return "orange";
  return "green";
}

async function loadHarassmentZones() {
  const res = await fetch("/api/harassment");
  const data = await res.json();

  data.forEach(zone => {
    const color = getColor(zone.severity);

    // Circle for unsafe zone
    L.circle([zone.lat, zone.lon], {
      radius: 100,
      color,
      fillColor: color,
      fillOpacity: 0.5
    }).addTo(map)
      .bindPopup(`Severity: ${zone.severity}`);

    // Add red-light icon for unlit streets
    if (zone.lit === "no") {
      const redIcon = L.icon({
        iconUrl: 'https://cdn-icons-png.flaticon.com/512/1828/1828843.png',
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });
      L.marker([zone.lat, zone.lon], { icon: redIcon })
        .addTo(map)
        .bindPopup("🚨 Poor lighting here");
    }
  });
}

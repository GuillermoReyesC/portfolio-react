import React, { useState, useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

/* ------------------------------------------------------------------ */
/*  Datos                                                              */
/* ------------------------------------------------------------------ */

// Mi base: la ciudad donde vivo (Chillán Viejo). Punto de partida
// de todas las distancias hacia mis lugares de trabajo.
const HOME = {
  id: "home",
  name: "Chillán Viejo",
  label: "Casa",
  role: "Desarrollador Web Freelance",
  period: "Sept 2020 - Presente",
  description:
    "Vivo en Chillán Viejo, Región de Ñuble. Desde aquí trabajo de forma remota.",
  city: "Villa Los Aromos 343, Chillán, Ñuble",
  position: [-36.6216, -72.1356],
  color: "#10b981",
  icon: "🏠",
  isHome: true,
  distanceKm: 0,
  distanceText: "Aquí vivo",
};

// Distancia real por carretera (Ruta 5 Sur) desde Chillán a cada lugar.
const CHILLAN_TO = {
  santiago: { km: 405, time: "4h 30min" },
  escamet: { km: 4, time: "10 min" },
  abasolo: { km: 3, time: "8 min" },
};

// Ubicaciones laborales (lat, lng reales).
const workLocations = [
  {
    id: "santiago",
    name: "Santiago",
    label: "Viumi Ltda.",
    role: "Full Stack Developer | Data Engineer",
    period: "Nov 2022 - Actualidad",
    description:
      "Desarrollo de aplicaciones web con C#, ASP.NET Razor Pages, integración de APIs (MercadoPago, Transbank, Chilexpress), SQL y Power BI. Trabajo 100% remoto desde Ñuble.",
    city: "Av. Alameda Libertador Bernardo O'Higgins 4050, Estación Central, Región Metropolitana",
    position: [-33.4510, -70.6830],
    color: "#06b6d4",
    icon: "💼",
    distanceKm: CHILLAN_TO.santiago.km,
    distanceText: CHILLAN_TO.santiago.time,
  },
  {
    id: "escamet",
    name: "Escamet",
    label: "Escamet Ltda.",
    role: "Desarrollador Laravel & Vue.js",
    period: "Jun 2020 - Sept 2020",
    description:
      "Desarrollo en Vue.js y Laravel. Reportes y módulo de exportación PDF. Empresa local en Chillán.",
    city: "Mariano Egaña 1461, Chillán Viejo, Ñuble",
    position: [-36.6170, -72.1220],
    color: "#8b5cf6",
    icon: "💼",
    distanceKm: CHILLAN_TO.escamet.km,
    distanceText: CHILLAN_TO.escamet.time,
  },
  {
    id: "abasolo",
    name: "Abasolo",
    label: "Abasolo Vallejo S.A",
    role: "Junior PHP Developer",
    period: "Jul 2019 - Nov 2019",
    description:
      "Desarrollo web PHP, JavaScript & MySQL. Formularios, reportes jQuery y soporte TI. Empresa local en Chillán.",
    city: "Av. O'Higgins 2086, Chillán, Ñuble",
    position: [-36.6060, -72.1030],
    color: "#f59e0b",
    icon: "💼",
    distanceKm: CHILLAN_TO.abasolo.km,
    distanceText: CHILLAN_TO.abasolo.time,
  },
  HOME,
];

// Ruta aproximada por la Ruta 5 Sur: Chillán Viejo -> Santiago.
const routeToSantiago = [
  [-36.6216, -72.1356], // Chillán Viejo (mi casa)
  [-36.5000, -72.0200], // enlace Ruta 5 Sur
  [-36.1500, -71.8100], // San Carlos / Ñiquén
  [-35.8459, -71.5930], // Linares
  [-35.4264, -71.6554], // Talca
  [-35.0000, -71.3000], // Molina / Río Claro
  [-34.7000, -71.0500], // Curicó
  [-34.4548, -70.9446], // San Fernando
  [-34.1708, -70.7446], // Rancagua
  [-33.8200, -70.7200], // Buin / Paine
  [-33.6100, -70.7100], // La Florida
  [-33.4489, -70.6693], // Santiago (Viumi)
];

const HOME_POS = HOME.position;
const SANTIAGO_POS = [-33.4489, -70.6693];

/* ------------------------------------------------------------------ */
/*  Helpers de Leaflet                                                 */
/* ------------------------------------------------------------------ */

function buildIcon(color, icon, isHome) {
  const size = isHome ? 46 : 36;
  const pulse = isHome
    ? '<span style="position:absolute;inset:0;border-radius:9999px;background:' +
      color +
      ';opacity:.5;animation:workmap-pulse 2s ease-out infinite"></span>'
    : "";
  return L.divIcon({
    className: "",
    html:
      '<div style="position:relative;width:' + size + 'px;height:' + size + 'px">' +
      pulse +
      '<div style="position:absolute;inset:0;background:' + color +
      ';border-radius:9999px;opacity:.3"></div>' +
      '<div style="position:relative;width:' + size + 'px;height:' + size +
      'px;background:' + color +
      ';border-radius:9999px;border:2px solid rgba(255,255,255,.9);display:flex;align-items:center;justify-content:center;font-size:' +
      (isHome ? 22 : 16) +
      'px;box-shadow:0 2px 12px rgba(0,0,0,.6)">' +
      icon + "</div></div>",
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
  });
}

function tagLabel(text, bg, color) {
  return L.divIcon({
    className: "",
    html:
      '<div style="transform:translate(-50%,10px);white-space:nowrap;padding:2px 9px;border-radius:6px;background:' +
      bg +
      ";color:" +
      color +
      ';font-size:10px;font-weight:700;letter-spacing:.5px;box-shadow:0 2px 8px rgba(0,0,0,.5)">' +
      text +
      "</div>",
    iconSize: [0, 0],
  });
}

/* ------------------------------------------------------------------ */
/*  Componente                                                         */
/* ------------------------------------------------------------------ */

export default function WorkMap() {
  const [activeLocation, setActiveLocation] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const mapElRef = useRef(null);
  const mapRef = useRef(null);
  const markerRefs = useRef({});

  // Animación de entrada
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Inicialización del mapa (una sola vez, cuando la sección entra en vista)
  useEffect(() => {
    if (!isVisible || mapRef.current) return;
    const el = mapElRef.current;
    if (!el) return;

    const map = L.map(el, {
      center: [-35.05, -71.4],
      zoom: 8,
      scrollWheelZoom: true,
      zoomControl: true,
      preferCanvas: true,
      worldCopyJump: true,
    });

    // Tiles OpenStreetMap (gratis, sin API key, sin avisos)
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    // Halo ancho de la ruta (sensación de carretera)
    L.polyline(routeToSantiago, {
      color: "#06b6d4",
      weight: 10,
      opacity: 0.1,
    }).addTo(map);

    // Línea punteada de la ruta
    L.polyline(routeToSantiago, {
      color: "#22d3ee",
      weight: 3,
      opacity: 0.9,
      dashArray: "2 10",
      lineCap: "round",
    }).addTo(map);

    // Etiqueta central de distancia
    const midIdx = Math.floor(routeToSantiago.length / 2);
    L.marker(routeToSantiago[midIdx], {
      interactive: false,
      icon: L.divIcon({
        className: "",
        html:
          '<div style="transform:translate(-50%,-50%);white-space:nowrap;padding:6px 14px;border-radius:9999px;background:rgba(15,23,42,.94);border:1px solid #06b6d4;color:#67e8f9;font-size:12px;font-weight:600;box-shadow:0 4px 18px rgba(6,182,212,.4)">' +
          "🛣️ ~405 km · 4h 30min en auto" +
          "</div>",
        iconSize: [0, 0],
      }),
    }).addTo(map);

    // Etiquetas fijas sobre casa y trabajo
    L.marker(HOME_POS, {
      interactive: false,
      icon: tagLabel("CASA · ÑUBLE", "rgba(16,185,129,.95)", "#052e16"),
    }).addTo(map);
    L.marker(SANTIAGO_POS, {
      interactive: false,
      icon: tagLabel("TRABAJO · RM", "rgba(6,182,212,.95)", "#042f2e"),
    }).addTo(map);

    // Marcadores
    workLocations.forEach((loc) => {
      const marker = L.marker(loc.position, {
        icon: buildIcon(loc.color, loc.icon, loc.isHome),
        zIndexOffset: loc.isHome ? 1000 : 0,
      }).addTo(map);

      const distanceHtml = loc.isHome
        ? ""
        : '<div style="margin-top:8px;padding:7px 9px;background:#0f172a;border:1px solid ' +
          loc.color +
          '40;border-radius:8px;font-size:11px;color:#cbd5e1">' +
          "📏 Desde Chillán Viejo: <strong style='color:" +
          loc.color +
          "'>" +
          loc.distanceKm +
          " km</strong> · " +
          loc.distanceText +
          "</div>";

      marker.bindPopup(
        '<div style="font-size:13px;color:#e2e8f0;max-width:230px">' +
          "<strong style='color:#fff'>" +
          loc.label +
          "</strong><br/>" +
          '<span style="color:' +
          loc.color +
          '">' +
          loc.role +
          "</span><br/>" +
          '<span style="color:#94a3b8;font-size:12px">' +
          loc.icon +
          " " +
          loc.city +
          " · " +
          loc.period +
          "</span>" +
          '<p style="font-size:11px;color:#94a3b8;margin-top:6px;line-height:1.5">' +
          loc.description +
          "</p>" +
          distanceHtml +
          "</div>"
      );

      marker.on("click", () => setActiveLocation(loc.id));
      markerRefs.current[loc.id] = marker;
    });

    mapRef.current = map;

    // El contenedor puede medir 0 en el primer frame: forzar el tamaño
    // varias veces y volver a encuadrar.
    const resize = () => {
      if (!mapRef.current) return;
      map.invalidateSize();
      map.fitBounds([HOME_POS, SANTIAGO_POS], { padding: [50, 50] });
    };

    const t1 = setTimeout(resize, 50);
    const t2 = setTimeout(resize, 300);
    const t3 = setTimeout(resize, 800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      map.remove();
      mapRef.current = null;
      markerRefs.current = {};
    };
  }, [isVisible]);

  // Navegar al seleccionar una ubicación
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !activeLocation) return;
    const loc = workLocations.find((l) => l.id === activeLocation);
    if (!loc) return;
    map.flyTo(loc.position, loc.isHome ? 11 : 12, { duration: 1.3 });
    const marker = markerRefs.current[loc.id];
    if (marker) marker.openPopup();
  }, [activeLocation]);

  const resetView = () => {
    setActiveLocation(null);
    const map = mapRef.current;
    if (map) {
      map.flyToBounds([HOME_POS, SANTIAGO_POS], {
        padding: [50, 50],
        duration: 1.2,
      });
    }
  };

  const workList = workLocations.filter((l) => !l.isHome);

  return (
    <section id="work-map" ref={sectionRef} className="relative py-24">
      {/* Fondo degradado */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-gray-900 to-cyan-950/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-gray-950/80" />

      <div className="relative container px-5 mx-auto max-w-7xl">
        {/* Encabezado */}
        <div
          className={`mb-10 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-cyan-400" />
            <span className="text-cyan-400 text-xs font-mono tracking-[0.25em] uppercase">
              Trayectoria &amp; Ubicación
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              Mapa de Carrera
            </h2>
            <p className="text-gray-400 max-w-lg text-sm leading-relaxed">
              Vivo en <span className="text-emerald-400 font-semibold">Chillán Viejo (Ñuble)</span> y
              trabajo de forma remota para una empresa en
              <span className="text-cyan-400 font-semibold"> Santiago.</span>
            </p>
          </div>
        </div>

        {/* Métricas dinámicas según la ubicación seleccionada */}
        <div
          className={`grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8 transition-all duration-700 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {(() => {
            const active = workLocations.find((l) => l.id === activeLocation);
            const isHome = !active || active.isHome;
            const metrics = isHome
              ? [
                  { label: "Mi ciudad", value: "Ñuble", sub: "Chillán Viejo", color: "#10b981" },
                  { label: "Distancia al trabajo", value: "~405 km", sub: "hasta Santiago", color: "#06b6d4" },
                  { label: "Tiempo de viaje", value: "4h 30min", sub: "por Ruta 5 Sur", color: "#22d3ee" },
                  { label: "Modalidad", value: "100% Remoto", sub: "desde Ñuble", color: "#8b5cf6" },
                ]
              : [
                  { label: "Ubicación", value: active.name, sub: active.city, color: active.color },
                  { label: "Distancia desde casa", value: active.distanceKm + " km", sub: "por Ruta 5 Sur", color: active.color },
                  { label: "Tiempo de viaje", value: active.distanceText, sub: "en auto", color: active.color },
                  { label: "Rol", value: active.role.split(" | ")[0], sub: active.period, color: active.color },
                ];
            return metrics.map((m) => (
              <div
                key={m.label}
                className="relative overflow-hidden rounded-xl border border-gray-700/70 bg-gray-800/40 p-4"
              >
                <span
                  className="absolute left-0 top-0 h-full w-1"
                  style={{ backgroundColor: m.color }}
                />
                <div className="text-[11px] uppercase tracking-wider text-white/90">
                  {m.label}
                </div>
                <div className="text-lg font-bold mt-1 truncate" style={{ color: m.color }}>
                  {m.value}
                </div>
                <div className="text-[11px] text-white/80 mt-0.5 truncate">{m.sub}</div>
              </div>
            ));
          })()}
        </div>

        {/* Dashboard: sidebar + mapa */}
        <div
          className={`rounded-2xl border border-gray-700/70 bg-gray-900/60 shadow-2xl shadow-black/40 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="grid grid-cols-1">
            {/* Sidebar */}
            <div className="border-b border-gray-700/70 bg-gray-900/70">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4">
                {/* Casa */}
                <button
                  onClick={() => setActiveLocation(HOME.id)}
                  className={`relative overflow-hidden rounded-xl border p-4 text-left transition-colors ${
                    activeLocation === HOME.id
                      ? "border-emerald-400/60 bg-gray-800/70"
                      : "border-gray-700/70 bg-gray-800/30 hover:bg-gray-800/50"
                  }`}
                >
                  <span className="absolute left-0 top-0 h-full w-1 bg-emerald-500" />
                  <div className="flex items-center gap-2">
                    <span className="text-base">{HOME.icon}</span>
                    <span className="text-sm font-semibold text-white">{HOME.label}</span>
                  </div>
                  <p className="text-[11px] text-white/70 mt-1">📍 {HOME.city}</p>
                </button>

                {/* Lugares de trabajo */}
                {workList.map((loc) => (
                  <button
                    key={loc.id}
                    onClick={() => setActiveLocation(loc.id)}
                    className={`relative overflow-hidden rounded-xl border p-4 text-left transition-colors ${
                      activeLocation === loc.id
                        ? "border-cyan-400/60 bg-gray-800/70"
                        : "border-gray-700/70 bg-gray-800/30 hover:bg-gray-800/50"
                    }`}
                  >
                    <span
                      className="absolute left-0 top-0 h-full w-1"
                      style={{ backgroundColor: loc.color }}
                    />
                    <div className="flex items-center gap-2">
                      <span className="text-base">{loc.icon}</span>
                      <span className="text-sm font-semibold text-white truncate">
                        {loc.name}
                      </span>
                    </div>
                    <p className="text-[11px] mt-1 truncate" style={{ color: loc.color }}>
                      {loc.role}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Mapa */}
            <div className="relative rounded-b-2xl overflow-hidden">
              <div
                ref={mapElRef}
                id="workmap-body"
                style={{
                  width: "100%",
                  height: "560px",
                  position: "relative",
                  zIndex: 0,
                  background: "#e5e7eb",
                }}
              />
              {/* Leyenda flotante */}
              <div className="pointer-events-none absolute left-3 bottom-3 z-[500] rounded-lg bg-gray-900/90 backdrop-blur border border-gray-700/70 px-3 py-2 text-[11px] text-white space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Casa (Ñuble)
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" /> Trabajo actual (Santiago)
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="w-5 h-0.5"
                    style={{
                      backgroundImage:
                        "linear-gradient(90deg,#22d3ee 50%,transparent 50%)",
                      backgroundSize: "8px 100%",
                    }}
                  />
                  Ruta 5 Sur
                </div>
              </div>
              {/* Botón centrar */}
              <button
                onClick={resetView}
                className="absolute right-3 top-3 z-[500] inline-flex items-center gap-1.5 rounded-lg bg-gray-900/90 backdrop-blur border border-gray-700/70 px-3 py-2 text-xs text-gray-300 hover:text-cyan-400 transition-colors"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Centrar todo
              </button>
            </div>
          </div>
        </div>

        {/* Detalle de la ubicación activa */}
        {activeLocation &&
          (() => {
            const loc = workLocations.find((l) => l.id === activeLocation);
            if (!loc) return null;
            return (
              <div className="mt-6 rounded-2xl border border-cyan-500/30 bg-gray-900/60 p-5">
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ backgroundColor: `${loc.color}20` }}
                  >
                    {loc.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold text-white">{loc.label}</h3>
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: `${loc.color}20`, color: loc.color }}
                      >
                        {loc.role}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {loc.city} · {loc.period}
                    </p>
                    <p className="text-sm text-gray-300 mt-3 leading-relaxed">
                      {loc.description}
                    </p>
                    {!loc.isHome && (
                      <div className="mt-3 inline-flex items-center gap-2 text-xs text-cyan-300">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a2 2 0 104 0m-4 0a2 2 0 11-4 0m10 0a2 2 0 104 0m-4 0a2 2 0 11-4 0" />
                        </svg>
                        {loc.distanceKm} km desde mi casa · {loc.distanceText} en auto
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}
      </div>
    </section>
  );
}

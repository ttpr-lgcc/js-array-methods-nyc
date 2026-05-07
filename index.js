'use strict';

const { bodegas, subwayLines, boroughs } = require("./data.js");

// =====================================================
// EXERCISE 1 — runTwice
// =====================================================
function runTwice(cb) {
  cb();
  cb();
}

// =====================================================
// EXERCISE 2 — listBodegas (forEach)
// =====================================================
function listBodegas() {
  let result = [];

  bodegas.forEach(bodega => {
    result.push(`${bodega.name} (${bodega.borough})`);
  });

  return result;
}

// =====================================================
// EXERCISE 3 — numberedSubwayLines (forEach + index)
// =====================================================
function numberedSubwayLines() {
  let result = [];

  subwayLines.forEach((line, index) => {
    result.push(`${index + 1}. ${line.line} train`);
  });

  return result;
}

// =====================================================
// EXERCISE 4 — bodegaNames (map)
// =====================================================
function bodegaNames() {
  return bodegas.map(bodega => bodega.name);
}

// =====================================================
// EXERCISE 5 — boroughsWithDensity (map + spread)
// =====================================================
function boroughsWithDensity() {
  return boroughs.map(borough => {
    return {
      ...borough,
      density: Math.round(borough.population / borough.areaSqMi)
    };
  });
}

// =====================================================
// EXERCISE 6 — totalStations (reduce)
// =====================================================
function totalStations() {
  return subwayLines.reduce((total, line) => {
    return total + line.stations;
  }, 0);
}

// =====================================================
// EXERCISE 7 — bodegasByBorough (reduce to object)
// =====================================================
function bodegasByBorough() {
  return bodegas.reduce((acc, bodega) => {
    const borough = bodega.borough;

    if (!acc[borough]) {
      acc[borough] = [];
    }

    acc[borough].push(bodega.name);

    return acc;
  }, {});
}

// =====================================================
// STRETCH — avg BEC price (filter + map + reduce)
// =====================================================
function avgBecPrice24Hr() {
  const filtered = bodegas.filter(b => b.open24Hours);

  const total = filtered
    .map(b => b.becPrice)
    .reduce((sum, price) => sum + price, 0);

  const avg = total / filtered.length;

  return Math.round(avg * 100) / 100;
}

// =====================================================
// EXPORTS — DO NOT CHANGE
// =====================================================
module.exports = {
  runTwice,
  listBodegas,
  numberedSubwayLines,
  bodegaNames,
  boroughsWithDensity,
  totalStations,
  bodegasByBorough,
  avgBecPrice24Hr
};
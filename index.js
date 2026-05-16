const { bodegas, subwayLines, boroughs } = require("./data.js");

function runTwice(cb) {
  cb();
  cb();
}

function listBodegas() {
  let result = [];

  bodegas.forEach((bodega) => {
    result.push(`${bodega.name} (${bodega.borough})`);
  });

  return result;
}

function numberedSubwayLines() {
  let result = [];

  subwayLines.forEach((line, index) => {
    result.push(`${index + 1}. ${line.line} train`);
  });

  return result;
}

function bodegaNames() {
  return bodegas.map((bodega) => bodega.name);
}

function boroughsWithDensity() {
  return boroughs.map((borough) => {
    return {
      ...borough,
      density: Math.round(borough.population / borough.areaSqMi)
    };
  });
}

function totalStations() {
  return subwayLines.reduce((total, line) => {
    return total + line.stations;
  }, 0);
}

function bodegasByBorough() {
  return bodegas.reduce((grouped, bodega) => {
    if (!grouped[bodega.borough]) {
      grouped[bodega.borough] = [];
    }

    grouped[bodega.borough].push(bodega.name);
    return grouped;
  }, {});
}

function avgBecPrice24Hr() {
  let open24 = bodegas.filter((bodega) => {
    return bodega.open24Hours === true;
  });

  let total = open24.reduce((sum, bodega) => {
    return sum + bodega.baconEggCheese;
  }, 0);

  return Number((total / open24.length).toFixed(2));
}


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
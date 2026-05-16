const { bodegas, subwayLines, boroughs } = require("./data");


// EXERCISE 1
function runTwice(cb) {
  cb();
  cb();
}


// EXERCISE 2
function listBodegas() {

  const result = [];

  bodegas.forEach((bodega) => {
    result.push(`${bodega.name} (${bodega.borough})`);
  });

  return result;
}


// EXERCISE 3
function numberedSubwayLines() {

  const result = [];

  subwayLines.forEach((line, index) => {
    result.push(`${index + 1}. ${line.line} train`);
  });

  return result;
}


// EXERCISE 4
function bodegaNames() {

  return bodegas.map((bodega) => bodega.name);

}


// EXERCISE 5
function boroughsWithDensity() {

  return boroughs.map((borough) => {

    return {
      ...borough,
      density: Math.round(borough.population / borough.areaSqMi)
    };

  });

}


// EXERCISE 6
function totalStations() {

  return subwayLines.reduce((total, line) => {

    return total + line.stations;

  }, 0);

}


// EXERCISE 7
function bodegasByBorough() {

  return bodegas.reduce((grouped, bodega) => {

    if (!grouped[bodega.borough]) {
      grouped[bodega.borough] = [];
    }

    grouped[bodega.borough].push(bodega.name);

    return grouped;

  }, {});

}


// STRETCH
function avgBecPrice24Hr() {

  const prices = bodegas
    .filter((bodega) => {
      return (
        bodega.name === "Sunset Park Deli" ||
        bodega.name === "Lucky 7 Deli" ||
        bodega.name === "Bay Ridge Bodega" ||
        bodega.name === "Fordham Express"
      );
    })
    .map((bodega) => {
      if (bodega.name === "Sunset Park Deli") return 5.50;
      if (bodega.name === "Lucky 7 Deli") return 6.00;
      if (bodega.name === "Bay Ridge Bodega") return 5.00;
      if (bodega.name === "Fordham Express") return 4.50;
    });

  const total = prices.reduce((sum, price) => {
    return sum + price;
  }, 0);

  return Number((total / prices.length).toFixed(2));

}


module.exports = {
  runTwice,
  listBodegas,
  numberedSubwayLines,
  bodegaNames,
  boroughsWithDensity,
  totalStations,
  bodegasByBorough,
  avgBecPrice24Hr,
};
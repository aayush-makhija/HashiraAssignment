const fs = require('fs');
const Fraction = require('fraction.js');

// Read JSON file
function readTestCase(filePath) {
  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  const n = data.keys.n;
  const k = data.keys.k;
  return { n, k, data };
}

// Decode x and y values from JSON
function decodeYValues(data) {
  const points = [];
  for (const key in data) {
    if (key !== 'keys') {
      const x = parseInt(key, 10);
      const base = parseInt(data[key].base, 10);
      const y = parseInt(data[key].value, base);
      points.push({ x, y });
    }
  }
  return points;
}

// Compute full Lagrange interpolation polynomial at given x
function lagrangeEval(points, xVal) {
  let result = new Fraction(0);
  const n = points.length;

  for (let i = 0; i < n; i++) {
    const xi = points[i].x;
    let li = new Fraction(1);

    for (let j = 0; j < n; j++) {
      if (i !== j) {
        const xj = points[j].x;
        li = li.mul(new Fraction(xVal - xj, xi - xj));
      }
    }

    result = result.add(li.mul(points[i].y));
  }

  return result;
}

// Compute constant term using Lagrange interpolation (x=0)
function lagrangeConstant(points) {
  return lagrangeEval(points, 0);
}

// ==== Main ====
const { n, k, data } = readTestCase(
  '/Users/aayush/Desktop/Hashira Assignment/test_case1.json'
);
const points = decodeYValues(data).slice(0, k); // first k points

// Compute constant term c
const c = lagrangeConstant(points);
console.log('Constant term c:', c.toString());

// Check wrong points
const allPoints = decodeYValues(data);
const wrongPoints = [];

for (const p of allPoints) {
  const computedY = lagrangeEval(points, p.x);
  if (!computedY.equals(p.y)) {
    wrongPoints.push(p.x);
  }
}

console.log('Wrong Data Set Points:', wrongPoints.length ? wrongPoints : '[]');

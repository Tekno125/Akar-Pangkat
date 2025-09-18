function arrayPangkat(baseMax, pangkat, limit) {
  const arr = [];
  for (let i = 1; i <= baseMax; i++) {
    const hasil = i ** pangkat;
    if (hasil <= limit) {
      arr.push(hasil);
    } else {
      break;
    }
  }
  return arr;
}


function simplifySqrt(n) {
  if (n < 0) return "Tidak bisa akar bilangan negatif"; // opsional
  if (n === 0) return "0";

  let outside = 1; // faktor di luar akar
  let inside = n;  // sisa di dalam akar

  // mulai dari kuadrat terbesar yang <= n
  for (let i = Math.floor(Math.sqrt(n)); i > 1; i--) {
    let square = i * i;
    if (n % square === 0) {
      outside = i;
      inside = n / square;
      break;
    }
  }

  if (inside === 1) return `${outside}`; // akar sempurna
  if (outside === 1) return `√${inside}`; // tidak bisa disederhanakan
  return `${outside}√${inside}`;
}

// Contoh penggunaan
console.log(simplifySqrt(72));  // "6√2"
console.log(simplifySqrt(50));  // "5√2"
console.log(simplifySqrt(144)); // "12"
console.log(simplifySqrt(17));  // "√17"

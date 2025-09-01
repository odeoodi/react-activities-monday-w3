const temperatureCelsius = [0, 15, 30, 45];

const temperatureKelvin = temperatureCelsius.map((temp) => temp +273.15);

console.log("Celsius: ", temperatureCelsius);
console.log("Kelvins: ", temperatureKelvin);

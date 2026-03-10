export const fetchComponents = () => {
  return Promise.resolve([
    { id: 1, name: "Resistor", x: 25, y: 40 },
    { id: 2, name: "Capacitor", x: 55, y: 30 },
    { id: 3, name: "Diode", x: 70, y: 60 },
    { id: 4, name: "Transistor", x: 40, y: 75 }
  ]);
};
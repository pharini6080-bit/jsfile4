let distance = Number(prompt("Enter the distance in km:"));
let transport = prompt("Enter transport type (Bus/Train/Flight):");
let farePerKm;

switch (transport.toLowerCase()) {
  case "bus":
    farePerKm = 3;
    break;
  case "train":
    farePerKm = 5;
    break;
  case "flight":
    farePerKm = 10;
    break;
  default:
    alert("Invalid transport type!");
    farePerKm = 0;
}

let totalFare = distance * farePerKm;

if (farePerKm > 0) {
  alert("Total Fare: " + totalFare);
}

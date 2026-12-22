// delivery.js - ითვლის შკვეთის მიტანის საფასურს და ამოწმებს,არის თუ არა უფასო.
// წესები: უფასოა წევრებისთვის ან 50 და მეტი შეკვეთისას;სხვა შმთხვევაში: 3 + 0.5 * distanceKm.

// data
const orderTotal = 20;
const distanceKm = 4;
const isMember = true;

//calculation
let deliveryFee = 0;
let isFreeDelivery = false;

if (isMember || orderTotal >= 50) {
    deliveryFee = 0;
    isFreeDelivery = true;
} else {
    deliveryFee = 3 + 0.5 * distanceKm;
    isFreeDelivery = false;
}

// decision 
let decisionText = "";

if (isFreeDelivery) {
    decisionText = "უფასო მიტანა";
} else {
    decisionText = "ფასიანი მიტანა";
}

// result
console.log(
    `შეკვეთა: ${orderTotal}, მანძილი: ${distanceKm} კმ,წევრი: ${isMember} -> ${decisionText}, საფასური: ${deliveryFee}`
)

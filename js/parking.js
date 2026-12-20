const formatPrice = (amount) => `${amount} ₾`;
const isValidHours = (hours) => hours >= 1 && hours <= 24;

const calculateFee = (hours) => {
    const fee = hours * 3;

    if (fee > 20) {
        return 20;
    }

    return fee;
};

const applyDiscount = (price, percent) => price - (price * percent) / 100;

const printReceipt = (hours, baseFee, total) => {
    console.log(`საათები: ${hours}`);
    console.log(`ტარიფით: ${formatPrice(baseFee)}`);

    if (total < baseFee) {
        console.log(`ფასდაკლება: ${formatPrice(baseFee - total)}`);
    }

    console.log(`გადასახდელი: ${formatPrice(total)}`);
};

const readHours = () => {
    while (true) {
        const answer = prompt("ჩაწერე რიცხვი 1-დან 24-მდე:");

        if (answer === null) {
            return null;
        }

        const hours = Number(answer);

        if (isValidHours(hours)) {
            return hours;
        }

        console.log("საათები არასწორია");
        alert("ჩაწერე რიცხვი 1-დან 24-მდე");
    }
};

const hours = readHours();

if (hours === null) {
    console.log("გადახდა გაუქმდა");
    alert("გადახდა გაუქმდა");
} else {
    const baseFee = calculateFee(hours);
    let total = baseFee;

    if (confirm("ამ უბნის მცხოვრები ხარ?")) {
        total = applyDiscount(baseFee, 50);
    }

    printReceipt(hours, baseFee, total);
    alert(`გადასახდელია ${formatPrice(total)}`);
}

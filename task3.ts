// Абстрактный класс Appliance
abstract class Appliance {
    abstract turnOn(): void;
    abstract turnOff(): void;
}

// Класс WashingMachine
class WashingMachine extends Appliance {
    turnOn(): void {
        console.log("Washing machine is ON");
    }

    turnOff(): void {
        console.log("Washing machine is OFF");
    }
}

// Класс Refrigerator
class Refrigerator extends Appliance {
    turnOn(): void {
        console.log("Refrigerator is ON");
    }

    turnOff(): void {
        console.log("Refrigerator is OFF");
    }
}

// Тест
const appliances: Appliance[] = [new WashingMachine(), new Refrigerator()];

appliances.forEach(appliance => {
    appliance.turnOn();
    appliance.turnOff();
});


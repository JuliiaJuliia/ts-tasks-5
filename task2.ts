// Абстрактный класс Shape
abstract class Shape {
    abstract calculateArea(): number;
}

// Абстрактный класс ColoredShape наследует Shape
abstract class ColoredShape extends Shape {
    abstract color: string;
}

// Класс ColoredCircle
class ColoredCircle extends ColoredShape {
    radius: number;
    color: string;

    constructor(radius: number, color: string) {
        super();
        this.radius = radius;
        this.color = color;
    }

    calculateArea(): number {
        return Math.PI * this.radius * this.radius;
    }
}

// Класс ColoredRectangle
class ColoredRectangle extends ColoredShape {
    width: number;
    height: number;
    color: string;

    constructor(width: number, height: number, color: string) {
        super();
        this.width = width;
        this.height = height;
        this.color = color;
    }

    calculateArea(): number {
        return this.width * this.height;
    }
}

// Тест
const shapes: ColoredShape[] = [
    new ColoredCircle(5, "Red"),
    new ColoredRectangle(4, 6, "Blue")
];

shapes.forEach(shape => {
    console.log(`Color: ${shape.color}, Area: ${shape.calculateArea()}`);
});


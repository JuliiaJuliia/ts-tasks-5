// Абстрактный класс Media
abstract class Media {
    abstract play(): void;
}

// Класс Audio
class Audio extends Media {
    play(): void {
        console.log("Playing audio");
    }
}

// Класс Video
class Video extends Media {
    play(): void {
        console.log("Playing video");
    }
}

// Тест
const mediaItems: Media[] = [new Audio(), new Video()];

mediaItems.forEach(item => item.play());



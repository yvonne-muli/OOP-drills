class Rectangle {
    constructor(width,height) {
    this.width = width;
    this.height = height;
    }

    area() {
        return this.width * this.height;
    }
    perimeter() {
        return 2*(this.width + this.height);
    }
}

    const myRectangle = new Rectangle(6,4);
    console.log(myRectangle.area());
    console.log(myRectangle.perimeter());

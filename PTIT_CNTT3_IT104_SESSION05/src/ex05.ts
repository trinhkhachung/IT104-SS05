class Rectangle {
  width: number;
  height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  calculateArea(): number {
    return this.width * this.height;
  }

  calculatePerimeter(): number {
    return 2 * (this.width + this.height);
  }
}

const rect = new Rectangle(5, 3);

console.log(`Chiều rộng: ${rect.width}`);
console.log(`Chiều dài: ${rect.height}`);
console.log(`Diện tích: ${rect.calculateArea()}`);
console.log(`Chu vi: ${rect.calculatePerimeter()}`);

rect.width = 7;
rect.height = 4;

console.log(`\nSau khi cập nhật:`);
console.log(`Chiều rộng: ${rect.width}`);
console.log(`Chiều dài: ${rect.height}`);
console.log(`Diện tích: ${rect.calculateArea()}`);
console.log(`Chu vi: ${rect.calculatePerimeter()}`);
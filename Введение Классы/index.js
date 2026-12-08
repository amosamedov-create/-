


// class User{
//     constructor(name , age){
//         this.name = name
//         this.age = age
//     }
// }

// let user = new User("Амир", 16)
// let user2 = new User("Maga", 27)
// let user3 = new User("Alex", 25)
// console.log(user);
// console.log(user2);
// console.log(user3);


class Car {
    constructor(marka, model, year, color) {
      this.marka = marka;
      this.model = model;
      this.year = year;
      this.color = color;
    }
  
    getMarka() {
      return this.marka;
    }
    getColor() {
      return this.color;
    }
    getCar() {
      return `Марка: ${this.marka}, Модель: ${this.model}, Год: ${this.year}, Цвет: ${this.color}`;
    }
  }
  
  let car = new Car("bmw", "m5", 2011, "black");
  let car2 = new Car("audi", "a6", 2009, "white");
  let car3 = new Car("mercedes", "cls", 2012, "pink");
  let car4 = new Car("nissan", "skyline", 2001, "yellow");
  console.log(car.getCar());
  console.log(car2.getCar());
  console.log(car3.getCar());
  console.log(car4.getCar());
  



class User{
    constructor(name , age){
        this.name = name
        this.age = age
    }
    getName(){
        return this.name
    }
}

let user = new User("Амир", 16)
let user2 = new User("Maga", 27)
let user3 = new User("Alex", 25)
console.log(user);
console.log(user2);
console.log(user3);

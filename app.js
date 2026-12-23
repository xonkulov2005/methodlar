//1-masala
// Bahosi 5, 4, 3 bo’lgan o’quvchilarni ismlaridan iborat massiv
// qaytaruvchi getNamesByGrade(students, grade) funksiya tuzing.

// const students = [
//   { name: "Quincy", percent: 96 },
//   { name: "Jason", percent: 84 },
//   { name: "Alexis", percent: 100 },
//   { name: "Sam", percent: 65 },
//   { name: "Katie", percent: 90 },
//   { name: "Anna", percent: 75 },
// ];
// const getNamesByGrade = (students, grade) => {
//   const filterStudents = students.filter((student) => {
//     let studentGrade;

//     if (student.percent >= 85) {
//       studentGrade = 5;
//     } else if (student.percent >= 70) {
//       studentGrade = 4;
//     } else if (student.percent >= 60) {
//       studentGrade = 3;
//     }
//     return grade === studentGrade;
//   });
//   return filterStudents.map((student) => {
//     return student.name;
//   });
// };
// console.log(getNamesByGrade(students, 5));

// 3-masala
// Massiv elementlari kvadratlaridan hosil bo’lgan massiv hosil
// qiling. (map)
// const arr = [1, 2, 3, 4, 5, 6];
// const newArr = arr.map((num) => num ** 2);
// console.log(newArr);

// 5-masala
// Satrdagi so’zlarning bosh harflarini oling. (split, map, join)
// const name = "Xonkulov Muxammadjon Soibjonvich";

// const nameArr = name
//   .split(" ")
//   .map((n) => n[0])
//   .join("");
// console.log(nameArr);

// 6-masala
// Massivdagi eng yosh va eng qarilarni topib, ularni yoshlarini
// farqini toping. (sort).
// const arr = [
//   { name: "John", age: 13 },
//   { name: "Mark", age: 56 },
//   { name: "Rachel", age: 45 },
//   { name: "Nate", age: 67 },
//   { name: "Jeniffer", age: 65 },
// ];

// arr.sort((a, b) => a.age - b.age);
// const yosh = arr[0].age;
// const qari = arr[arr.length - 1].age;
// const farq = qari - yosh;
// console.log(yosh, qari, farq);

// 7-masala
// N ta elementdan iborat massiv berilgan.
// Massiv elementlari orasidan juftlarini va toqlarini o'z ichiga
// oladigan massivlar hosil qilinsin. (filter)
// const arr = [1, 2, 3, 4, 5, 6, 7, 8];
// const juft = arr.filter((num) => num % 2 == 0);
// const toq = arr.filter((num) => num % 2 == 1);
// console.log(juft);
// console.log(toq);

// 9-masala
// Products massivini id, name, price, rating va discount
// bo'yicha sortlash; (sort)
// const products = [
//   {
//     id: 1,
//     name: "iPhone 15 Pro",
//     category: "Smartphones",
//     price: 999,
//     discount: 99.9,
//     rating: 3,
//     stock: 15,
//   },
//   {
//     id: 2,
//     name: "Samsung Galaxy S24 Ultra",
//     category: "Smartphones",
//     price: 1199,
//     discount: 119.9,
//     rating: 4,
//     stock: 10,
//   },
//   {
//     id: 3,
//     name: "MacBook Air M3",
//     category: "Laptops",
//     price: 1099,
//     discount: 109.9,
//     rating: 1,

//     stock: 8,
//   },
//   {
//     id: 4,
//     name: "Dell XPS 15",
//     category: "Laptops",
//     price: 1499,
//     discount: 149.9,
//     rating: 10,
//     stock: 5,
//   },
//   {
//     id: 5,
//     name: "Sony WH-1000XM5",
//     category: "Headphones",
//     price: 399,
//     discount: 39.9,
//     rating: 2,
//     stock: 25,
//   },
//   {
//     id: 6,
//     name: "AirPods Pro 2",
//     category: "Headphones",
//     price: 249,
//     discount: 24.9,
//     rating: 9,
//     stock: 30,
//   },
//   {
//     id: 7,
//     name: "iPad Air",
//     category: "Tablets",
//     price: 599,
//     discount: 59.9,
//     rating: 7,
//     stock: 12,
//   },
//   {
//     id: 8,
//     name: "Apple Watch Series 9",
//     category: "Wearables",
//     price: 399,
//     discount: 39.9,
//     rating: 8,
//     stock: 18,
//   },
// ];
// const sortedId = products.sort((a, b) => a.id - b.id);
// console.log(sortedId);

// const sortedPrice = products.sort((a, b) => a.price - b.price);
// console.log(sortedPrice);
// const sortedName = products.sort((a, b) => {
//   if (a.name > b.name) return 1;
//   if (a.name < b.name) return -1;
//   return 0;
// });
// console.log(sortedName);
// const sortedRating = products.sort((a, b) => a.rating - b.rating);
// console.log(sortedRating);

// const sortedDiscount = products.sort((a, b) => a.discount - b.discount);
// console.log(sortedDiscount);

// 10-masala
// Rating bo'yicha eng kuchli product topilsin. (sort)
// const products = [
//   { id: 1, name: "Laptop", price: 1200, rating: 4.8, discount: 10 },
//   { id: 2, name: "Phone", price: 800, rating: 4.5, discount: 15 },
//   { id: 3, name: "Tablet", price: 500, rating: 4.9, discount: 5 },
//   { id: 4, name: "Monitor", price: 300, rating: 4.2, discount: 20 },
// ];

// const yaxshiProduct = (products) => {
//   return products.sort((a, b) => b.rating - a.rating)[0];
// };

// console.log(yaxshiProduct(products));

// 11-masala
//  Narxi eng past bo'lgan product topilsin. (sort)
// const products = [
//   { id: 1, name: "Laptop", price: 1200, rating: 4.8, discount: 10 },
//   { id: 2, name: "Phone", price: 800, rating: 4.5, discount: 15 },
//   { id: 3, name: "Tablet", price: 500, rating: 4.9, discount: 5 },
//   { id: 4, name: "Monitor", price: 300, rating: 4.2, discount: 20 },
// ];

// const pastProduct = (products) => {
//   return products.sort((a, b) => a.rating - b.rating)[0];
// };

// console.log(pastProduct(products));

// 13-masala
// Faqatgina products nomlaridangina iborat bo'lgan massiv
// qaytaring. (map)

// const products = [
//   {
//     id: 1,
//     name: "iPhone 15 Pro",
//     category: "Smartphones",
//     price: 999,
//     stock: 15,
//   },
//   {
//     id: 2,
//     name: "Samsung Galaxy S24 Ultra",
//     category: "Smartphones",
//     price: 1199,
//     stock: 10,
//   },
//   {
//     id: 3,
//     name: "MacBook Air M3",
//     category: "Laptops",
//     price: 1099,
//     stock: 8,
//   },
//   {
//     id: 4,
//     name: "Dell XPS 15",
//     category: "Laptops",
//     price: 1499,
//     stock: 5,
//   },
//   {
//     id: 5,
//     name: "Sony WH-1000XM5",
//     category: "Headphones",
//     price: 399,
//     stock: 25,
//   },
//   {
//     id: 6,
//     name: "AirPods Pro 2",
//     category: "Headphones",
//     price: 249,
//     stock: 30,
//   },
//   {
//     id: 7,
//     name: "iPad Air",
//     category: "Tablets",
//     price: 599,
//     stock: 12,
//   },
//   {
//     id: 8,
//     name: "Apple Watch Series 9",
//     category: "Wearables",
//     price: 399,
//     stock: 18,
//   },
// ];
// const mapedProduct = products.map((product) => product.name);
// console.log(mapedProduct);

// 14-masala
// Id si 5 bo'lgan elementni nomini qaytaruvchi dastur yozing.
// (find)
// const findId = products.find((id) => id.id == 5);
// console.log(findId);

// 15-masala
// Id si 4 bo'lgan productni o'chiruvchi dastur yozing. (fiter)

// let products = [
//   {
//     id: 6,
//     name: "Smarthpone",
//     price: 12000,
//     rating: 4.5,
//     discount: 20,
//   },
//   {
//     id: 2,
//     name: "Acer",
//     price: 10000,
//     rating: 4.3,
//     discount: 10,
//   },
//   {
//     id: 1,
//     name: "Mac book",
//     price: 17000,
//     rating: 4.7,
//     discount: 40,
//   },
//   {
//     id: 4,
//     name: "HP",
//     price: 21000,
//     rating: 4.1,
//     discount: 30,
//   },
//   {
//     id: 5,
//     name: "Dell",
//     price: 35000,
//     rating: 4.9,
//     discount: 30,
//   },
// ];
// const removeId = products.filter((id) => id.id != 4);
// console.log(removeId);

// 16-masala
//  Berilgan satrni faqatgina harflardan iborat ekanligiga
// tekshiring (split, every)
// const name = "Xonqulov Muxammadjon 2005 true";
// const nameArr = name.split("");
// console.log(nameArr);
// const letter = nameArr.every((word) => {
//   return /[a-zA-Z]/.test(word);
// });
// console.log(letter);

// 17. Massiv truthy va falsy elementlardan tuzilgan. O’sha
// massivdagi truthy va falsy elementlarni alohida massivlarga
// ajratib object qilib qaytaruvchi getTruthyFalsy funksiya tuzing.
// (filter)

// const arr = [false, 1, 10, "", null, "abdulaziz", 1.13, 0];
// const getTruthyFalsy = (arr) => {
//   const truthy = arr.filter((item) => Boolean(item));
//   const falsy = arr.filter((item) => !Boolean(item));
//   return { truthy, falsy };
// };
// console.log(getTruthyFalsy(arr));

// 18. Satr berilgan.
// Satrdagi so'zlar uzunligidan iborat bo'lgan massiv qaytaring.
// (split, map)
// const word = "Men Abdulaziz Programmerman";
// const newArr = word.split(" ");
// console.log(newArr);
// const countArr = newArr.map((count) => count.length);
// console.log(countArr);

// 19. Satrni bo'sh joy bor yoki yo'qligini tekshiring. (split,
// some)
// const text = "Men Abdulaziz Programmerman";
// const textArr = text.split("");
// const result = textArr.some((char) => {
//   return char === " ";
// });

// console.log(result);

// 20. Objectning kalit va qiymatlarining string ko'rinishidagi
// yig'indisidan iborat massiv qaytaring. (Object.entries, map,
// join)
// const obj = { a: 2, b: 5, c: 7 };
// const result = Object.entries(obj).map((item) => {
//   return item.join("");
// });

// console.log(result);

// 21. Sonning raqamlari yig'indisini hisoblab beradigan digitSum()
// funksiya yozing. (rekursiv funksiya)
// function digitSum(num) {
//   if (num === 0) {
//     return 0;
//   }
//   return (num % 10) + digitSum(Math.floor(num / 10));
// }

// console.log(digitSum(1234));

// 23. grade propertyga protcent 90-100 o'rtasida bo'lsa 5, 80-90
// o'rtasida bo'lsa 4, 70-80 o'rtasida bo'lsa 3 bahoni, qolgan
// holatlarda 2 bahoni o'zlashtiring.(map)
// const pupils = [
//   { name: "Ali", percent: 95 },
//   { name: "Vali", percent: 85 },
//   { name: "Hasan", percent: 75 },
//   { name: "Husan", percent: 60 },
// ];
// const addGrade = (pupils) => {
//   return pupils.map((pupil) => {
//     let grade;
//     if (pupil.percent >= 90) {
//       grade = 5;
//     } else if (pupil.percent >= 80) {
//       grade = 4;
//     } else if (pupil.percent >= 70) {
//       grade = 3;
//     } else {
//       grade = 2;
//     }
//     return {
//       ...pupil,
//       grade: grade,
//     };
//   });
// };
// console.log(addGrade(pupils));

// 24. isPassed propertyga protcent 70 dan o'tsa true, aks holda
// false qiymat o'zlashtirilsin. (map)
// const pupils = [
//   { name: "Ali", percent: 95 },
//   { name: "Vali", percent: 85 },
//   { name: "Hasan", percent: 65 },
//   { name: "Husan", percent: 50 },
// ];

// const addPassed = (pupils) => {
//   return pupils.map((pupil) => {
//     let status;
//     if (pupil.percent >= 70) {
//       status = true;
//     } else {
//       status = false;
//     }
//     return {
//       ...pupil,
//       isPassed: status,
//     };
//   });
// };
// console.log(addPassed(pupils));

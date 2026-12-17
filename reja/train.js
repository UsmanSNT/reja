// MITASK-D

function findDoublers(str) {
  if (typeof str !== "string") {
    throw new TypeError("findDoublers: argument must be a string");
  }

  const seen = new Set();

  for (const char of str.toLowerCase()) {
    // faqat harflar tekshiriladi (bo'sh joy, raqam, belgilar hisobga olinmaydi)
    if (!/\p{L}/u.test(char)) continue;

    if (seen.has(char)) return true;
    seen.add(char);
  }

  return false;
}

console.log(findDoublers("hello")); // true  ("l" 2 marta)
console.log(findDoublers("Joseph")); // false
console.log(findDoublers("Anor")); // true  ("A" va "a" bir xil harf)
console.log(findDoublers("arra")); // false (bo'sh joylar hisoblanmaydi)
console.log(findDoublers("")); // false

// TASK-D
/*
function checkContent(a, b) {
  let first = a.split("").sort().join("");
  let second = b.split("").sort().join("");

  return first === second;
}
let letters = ["m", "i", "t", "g", "r", "o", "u", "p"];

console.log(checkContent("mitgroup", "gmtiprou"));
*/

// TASK-C
/* class Shop {
  constructor(non, lagmon, cola) {
    this.non = non;
    this.lagmon = lagmon;
    this.cola = cola;
  }

  vaqt() {
    const hozir = new Date();
    const soat = String(hozir.getHours()).padStart(2, "0");
    const daqiqa = String(hozir.getMinutes()).padStart(2, "0");
    return `${soat}:${daqiqa}`;
  }

  qoldiq() {
    const xabar = `Hozir ${this.vaqt()}da ${this.non}ta non, ${this.lagmon}ta lag'mon va ${this.cola}ta cola mavjud!`;
    console.log(xabar);
    return xabar;
  }

  sotish(mahsulot, soni) {
    if (this[mahsulot] === undefined) {
      console.log(`Bizda "${mahsulot}" degan mahsulot yo'q`);
      return;
    }
    if (this[mahsulot] < soni) {
      console.log(`Kechirasiz, faqat ${this[mahsulot]}ta ${mahsulot} qolgan`);
      return;
    }
    this[mahsulot] -= soni;
    console.log(`Hozir ${this.vaqt()}da ${soni}ta ${mahsulot} sotildi`);
  }

  qabul(mahsulot, soni) {
    if (this[mahsulot] === undefined) {
      console.log(`Bizda "${mahsulot}" degan mahsulot yo'q`);
      return;
    }
    this[mahsulot] += soni;
    console.log(`Hozir ${this.vaqt()}da ${soni}ta ${mahsulot} qabul qilindi`);
  }
}

// --- Sinab ko'ramiz ---
const shop = new Shop(4, 5, 2);
shop.qoldiq();
shop.sotish("non", 3);
shop.qabul("cola", 4);
shop.qoldiq();
*/
//MITASK-B

// function countDigits(str) {
//   let count = 0;

//   for (let i = 0; i < str.length; i++) {
//     const ch = str[i];

//     if (ch >= "0" && ch <= "9") {
//       count++;
//     }
//   }

//   return count;
// }

// console.log(countDigits("ad2a54y79wet0sfgb9")); // 7

// //MITASK-A
// function countLetter(harf, soz) {
//   let hisob = 0;

//   for (let i = 0; i < soz.length; i++) {
//     if (soz[i] === harf) {
//       hisob++;
//     }
//   }
//   return hisob;
// }

// console.log(countLetter("e", "engineer"));

// console.log("Jack Ma maslahatlari")
// const list = [
//     "yaxshi talab bo'ling", // 0 - 20
//     "to'g'ri boshliq tanlang va ko'proq xato qiling", // 20 - 30
//     "O'zingiz uchun ishlashni boshlang", // 30- 40
//     "Siz kuchli bo'lgan narsalarni qiling", // 40 - 50
//     "Yoshlarga investetsiya qiling" ,// 50 - 60
//     "endi dam oling ", // 60 +
// ];

// function maslahatBering(a , callback) {
//     if(typeof a !== "number") callback("insert a number", null);
//     else if(a<=20) callback(null, list[0]);
//     else if(a > 20 && a <= 30) callback(null, list[1]);
//     else if(a > 30 && a <= 40) callback(null, list[2]);
//     else if(a > 40 && a <= 50) callback(null, list[3]);
//     else if(a > 50 && a <= 60) callback(null, list[4]);
//     else {
//         setTimeout(function () {
//             callback(null, list[5]);
//         }, 5000);
//         // callback(null, list[5]);
//     }
// }

// console.log("Passed here 0");
// maslahatBering(65, (err, data) => {
//     if (err) console.log("ERROR:", err);
//     else {
//         console.log("Senga maslahat:", data)
//     }
// });
// console.log("Passed here 1")

// ASYNC function
// async function maslahatBering(a) {
//     if(typeof a !== "number") throw new Error("insert a number");
//     else if(a <= 20) return list[0];
//     else if(a > 20 && a <= 30) return list[1];
//     else if(a > 30 && a <= 40) return list[2];
//     else if(a > 40 && a <= 50) return list[3];
//     else if(a > 50 && a <= 60) return list[4];
//     else {
// return new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve(list[5]);
//     }, 5000);
// })

//         return list[5];
//         // setTimeout(function () {
//         //     return list[5];
//         // }, 5000);
//     }
// }

// call via .then/.catch
// console.log("Passed here 0");
// maslahatBering(65)
//     .then((data) => {
//         console.log("Senga maslahat:", data)
//     })
//     .catch((err) => {
//         console.log("ERROR:", err);
//     });

// console.log("Passed here 1")

// // call via  async / await
// async function run() {
//     let javob = await maslahatBering(20);
//     console.log("Sizga maslahat:", javob);
//     javob = await maslahatBering(34);
//     console.log("Sizga maslahat:", javob);
//     javob = await maslahatBering(43);
//     console.log("Sizga maslahat:", javob);
//     javob = await maslahatBering(55);
//     console.log("Sizga maslahat:", javob);
//     javob = await maslahatBering(66);
//     console.log("Sizga maslahat:", javob)
// }

// run();

// Synchronous hamda Asynchronous
// Synchronous operatsiyalar to'liq ishga tushib bulgach Asynchronous operatsiyalariga utadi

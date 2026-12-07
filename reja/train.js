//MITASK-B

function countDigits(str) {
  let count = 0;

  for (let i = 0; i < str.length; i++) {
    const ch = str[i];

    if (ch >= "0" && ch <= "9") {
      count++;
    }
  }

  return count;
}

console.log(countDigits("ad2a54y79wet0sfgb9")); // 7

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

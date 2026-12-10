console.log("Brauser JS ishga tushdi");

function itemTempleate(item) {
  return `<li
    class="list-group-item list-group-item-info d-flex align-items-center justify-content-between"
  >
    <span class="item-text">${item.reja}</span>
    <div>
      <button data-id="${item._id}" class="edit-me btn btn-secondary btn-sm mr-1">
        Ozgartirish
      </button>
      <button data-id="${item._id}" class="delete-me btn btn-danger btn-sm">
        Ochirish
      </button>
    </div>
  </li>
    `;
}

let createFiled = document.getElementById("create-field");

document.getElementById("create-form").addEventListener("submit", function (e) {
  e.preventDefault();

  axios
    .post("/create-item", { reja: createFiled.value })
    .then((response) => {
      document
        .getElementById("item-list")
        .insertAdjacentHTML("beforeend", itemTempleate(response.data));
      createFiled.value = "";
      createFiled.focus();
    })
    .catch((err) => {
      console.log("Iltimos qayta urunib kuring, xatolik yuz berdi:");
    });
});

document.addEventListener("click", function (e) {
  // delete oper
  // console.log(e.target);
  if (e.target.classList.contains("delete-me")) {
    //  alert("Siz itemni o'chirishni xohlaysizmi?");
    axios
      .post("/delete-item", { id: e.target.getAttribute("data-id") })
      .then((response) => {
        console.log(response.data);
        e.target.parentElement.parentElement.remove();
      })
      .catch((err) => {
        console.log("Iltimos qayta urunib kuring, xatolik yuz berdi:");
      });
  }

  // edit oper
  if (e.target.classList.contains("edit-me")) {
    //  alert("Siz itemni tahrirlashni xohlaysizmi?");
    if (confirm("Siz itemni tahrirlashni xohlaysizmi?")) {
      /*     alert("Yes deb bajarildi");
    } else {
      alert("No deb bajarildi"); */
    }
  }
});

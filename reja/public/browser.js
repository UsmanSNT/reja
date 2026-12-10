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

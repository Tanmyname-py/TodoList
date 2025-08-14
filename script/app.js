const myform = document.getElementById("todo-form");
const myUl = document.getElementById("todo-list");
const input = document.getElementById("todo-input");
const Todos = JSON.parse(localStorage.getItem("todos")) || [];
function SaveTodo() {
  localStorage.setItem("todos", JSON.stringify(Todos));
}

function clearTodo() {
  localStorage.clear();
}

function RenderList() {
  myUl.innerHTML = ``;
  Todos.forEach((item, index) => {
    const lenLi = myUl.querySelectorAll("li").length + 1;
    const li = document.createElement("li");
    const check = document.createElement("span");
    const edit = document.createElement("span");
    const paragraf = document.createElement("p");
    const del = document.createElement("span");
    paragraf.setAttribute("class", "text-todo");
    check.setAttribute("class", "material-symbols-outlined check-box");
    check.textContent = "check_box";
    edit.setAttribute("class", "material-symbols-outlined add");
    edit.textContent = "edit_square";
    del.setAttribute("class", "material-symbols-outlined delete");
    del.textContent = "delete";
    li.setAttribute("data-index", lenLi);
    paragraf.textContent = item;
    li.appendChild(check);
    li.appendChild(paragraf);
    li.appendChild(edit);
    li.appendChild(del);
    li.setAttribute("data-index", index);
    myUl.appendChild(li);
  });
}

myform.addEventListener("submit", (e) => {
  e.preventDefault();
  if (input.value === "" && !input.value)
    return alert("Input tidak boleh kosong");
  const lenLi = myUl.querySelectorAll("li").length + 1;
  const li = document.createElement("li");
  const check = document.createElement("span");
  const edit = document.createElement("span");
  const paragraf = document.createElement("p");
  const del = document.createElement("span");
  paragraf.setAttribute("class", "text-todo");
  check.setAttribute("class", "material-symbols-outlined check-box");
  check.textContent = "check_box";
  edit.setAttribute("class", "material-symbols-outlined add");
  edit.textContent = "edit_square";
  del.setAttribute("class", "material-symbols-outlined delete");
  del.textContent = "delete";
  li.setAttribute("data-index", lenLi);
  paragraf.textContent = input.value;
  li.appendChild(check);
  li.appendChild(paragraf);
  li.appendChild(edit);
  li.appendChild(del);
  myUl.appendChild(li);
  // li.insertBefore(input.vlue, li.children[1]);
  Todos.push(input.value);
  SaveTodo();
});

myUl.addEventListener("click", (e) => {
  if (e.target.classList.contains("add")) {
    const li = e.target.closest("li");
    const inputBox = document.createElement("input");
    inputBox.type = "text";
    inputBox.id = "add";
    inputBox.value = li.querySelector("p").textContent;
    li.replaceChild(inputBox, li.querySelector("p"));
    inputBox.focus();
    inputBox.addEventListener("blur", () => {
      const p = document.createElement("p");
      p.setAttribute("class", "text-todo");
      p.textContent = inputBox.value;
      li.replaceChild(p, inputBox);
      if (!inputBox.value) {
        Todos.splice(Number(li.getAttribute("data-index")), 1, inputBox.value);
        li.remove();
      }
      SaveTodo();
    });
    //  changeInput.classListtListener("blur", () => {
    //   console.log("input unfocus");
    //   li.innerHTML = `<span class="material-symbols-outlined check-box">check_box</span>${changeInput.value}<span class="material-symbols-outlined add">edit_square</span><span class="material-symbols-outlined delete">delete</span>`;
    // });
  } else if (e.target.classList.contains("delete")) {
    const li = e.target.closest("li");
    Todos.splice(Number(li.getAttribute("data-index")), 1);
    SaveTodo();
    li.remove();
  }
});
RenderList();

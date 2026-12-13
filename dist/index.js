"use strict";
(() => {
  // node_modules/uuid/dist/stringify.js
  var byteToHex = [];
  for (let i = 0; i < 256; ++i) {
    byteToHex.push((i + 256).toString(16).slice(1));
  }
  function unsafeStringify(arr, offset = 0) {
    return (byteToHex[arr[offset + 0]] + byteToHex[arr[offset + 1]] + byteToHex[arr[offset + 2]] + byteToHex[arr[offset + 3]] + "-" + byteToHex[arr[offset + 4]] + byteToHex[arr[offset + 5]] + "-" + byteToHex[arr[offset + 6]] + byteToHex[arr[offset + 7]] + "-" + byteToHex[arr[offset + 8]] + byteToHex[arr[offset + 9]] + "-" + byteToHex[arr[offset + 10]] + byteToHex[arr[offset + 11]] + byteToHex[arr[offset + 12]] + byteToHex[arr[offset + 13]] + byteToHex[arr[offset + 14]] + byteToHex[arr[offset + 15]]).toLowerCase();
  }

  // node_modules/uuid/dist/rng.js
  var rnds8 = new Uint8Array(16);
  function rng() {
    return crypto.getRandomValues(rnds8);
  }

  // node_modules/uuid/dist/v4.js
  function v4(options, buf, offset) {
    if (!buf && !options && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    return _v4(options, buf, offset);
  }
  function _v4(options, buf, offset) {
    options = options || {};
    const rnds = options.random ?? options.rng?.() ?? rng();
    if (rnds.length < 16) {
      throw new Error("Random bytes length must be >= 16");
    }
    rnds[6] = rnds[6] & 15 | 64;
    rnds[8] = rnds[8] & 63 | 128;
    if (buf) {
      offset = offset || 0;
      if (offset < 0 || offset + 16 > buf.length) {
        throw new RangeError(`UUID byte range ${offset}:${offset + 15} is out of buffer bounds`);
      }
      for (let i = 0; i < 16; ++i) {
        buf[offset + i] = rnds[i];
      }
      return buf;
    }
    return unsafeStringify(rnds);
  }
  var v4_default = v4;

  // src/index.ts
  var inputUser = document.querySelector("#input-user");
  var btnSubmit = document.querySelector("#submit");
  var listItems = document.querySelector(".list-section");
  var taskList = [];
  btnSubmit?.addEventListener("click", () => {
    let inputValue = inputUser?.value.trim();
    if (!inputValue) {
      alert("Please the valid value!");
      return;
    }
    addListFn(inputValue);
  });
  function addListFn(inputValue) {
    const tasks = {
      id: v4_default(),
      userInput: inputValue,
      isCheck: false
    };
    taskList?.push(tasks);
    renderTasks();
  }
  function renderTasks() {
    if (!listItems) return;
    listItems.innerHTML = "";
    taskList.forEach((task, index) => {
      const item = document.createElement("div");
      item.className = "list-items";
      item.innerHTML = `
        <input type="checkbox" ${task.isCheck ? "checked" : ""} class='check-btn'>
        <p class="list-name">${task.userInput}</p>
        <button class="delete-btn">DELETE</button>
    `;
      const checkBox = item.querySelector("/check-btn");
      checkBox?.addEventListener("change", () => {
        toggleChange(task.id, checkBox.checked);
      });
      const deleteBtn = item.querySelector(".delete-btn");
      deleteBtn?.addEventListener("click", () => {
        taskList.splice(index, 1);
        renderTasks();
      });
      listItems.appendChild(item);
    });
  }
  function toggleChange(id, checked) {
    const taskToggle = taskList.find((task) => task.id === id);
    if (taskToggle) taskToggle.isCheck = checked;
    return taskToggle;
  }
})();

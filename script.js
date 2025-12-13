"use strict";

//  forThemeSwitching

function forDarkandLightMode() {
  const domObject = {
    body: document.body,
    header: document.querySelector(".header"),
    modeState: document.querySelector(".darklight-logo"),
    ToLightMode: document.querySelector(".mode--1"),
    ToDarkMode: document.querySelector(".mode--2"),
    extensionLists: document.querySelectorAll(".extension-head-name"),
    states: document.querySelectorAll(".states p"),
    extensions: document.querySelectorAll(".extension"),
    extensionName: document.querySelectorAll(".extension-name"),
    extensionDescript: document.querySelectorAll(".extension-description"),
    removeBtn: document.querySelectorAll(".remove-text"),
  };

  const modes = [domObject.ToLightMode, domObject.ToDarkMode];

  function forModeBtnSwitch(e) {
    for (const [i, mode] of modes.entries()) {
      if (mode === e.target) {
        mode.classList.add("hidden");
        modes[1 - i].classList.remove("hidden");
        return;
      }
    }
  }

  function forThemeSwitching(obj) {
    for (const value of Object.values(obj)) {
      if (value instanceof NodeList) {
        value.forEach((el) => el.classList.toggle("light-mode"));
      } else {
        value.classList.toggle("light-mode");
      }
    }
  }

  domObject.modeState.addEventListener("click", function (e) {
    forModeBtnSwitch(e);
    forThemeSwitching(domObject);
  });
}
forDarkandLightMode();

// States Switching

function forRadioBtn() {
  // DOM variables
  const remoVeBtn = document.querySelectorAll(".remove-btn");
  const btnBox = document.querySelectorAll(".extension-cta");
  const removeBtn = [...remoVeBtn];

  function forButtonSwitch(e) {
    const link = e.target;
    const attachedLink = e.currentTarget;
    const btn = this;
    const btnOff = this.querySelector(".toggle-btn-off");
    const btnOn = this.querySelector(".toggle-btn-on");

    if (btnOn.contains(link)) {
      const card = this.closest(".extension");
      card.dataset.mode = 1;
      link.classList.add("hidden");
      btnOff.classList.remove("hidden");
      attachedLink.style.backgroundColor = "#474a54";
    }
    if (btnOff.contains(link)) {
      link.classList.add("hidden");
      btnOn.classList.remove("hidden");
      const card = this.closest(".extension");
      card.dataset.mode = 0;

      attachedLink.style.backgroundColor = "#de473fff";
    }
  }

  removeBtn.forEach((reBtn) => {
    reBtn.addEventListener("click", forButtonSwitch.bind(reBtn));
  });
}
forRadioBtn();

// Filter for All/Active/ Non-active

// Variables
const states = document.querySelector(".states");
const remoVeBtn = document.querySelectorAll(".remove-btn");
const removeBtn = [...remoVeBtn];
const extensionCards = document.querySelectorAll(".extension");
const extensionGrid = document.querySelector(".extension-grid");

function forAllState(e) {
  const link = e.target;
  // extensionGrid.innerHTML = "";
  extensionCards.forEach((card) => extensionGrid.append(card));
}

function forActive(e) {
  const link = e.target;

  const activeCards = [...extensionCards].filter(
    (extCard) => Number(extCard.dataset.mode) === 0
  );

  // display the cards

  extensionGrid.innerHTML = "";

  activeCards.forEach((card) => {
    extensionGrid.append(card);
  });
}

function forisInActive(e) {
  const link = e.target;

  const nonActiveCards = [...extensionCards].filter(
    (extCard) => Number(extCard.dataset.mode) === 1
  );

  // display the cards

  extensionGrid.innerHTML = "";

  nonActiveCards.forEach((card) => {
    extensionGrid.append(card);
  });
}

states.addEventListener("click", function (e) {
  const link = e.target;
  const [all, active, inActive] = link
    .closest(".states")
    .querySelectorAll(".states p");

  if (link === all) forAllState(e);
  if (link === active) forActive(e);
  if (link === inActive) forisInActive(e);
});

// for remove

function setupRemove() {
  extensionGrid.addEventListener("click", function (e) {
    const removeBtn = e.target.closest(".remove-text");
    if (!removeBtn) return;

    const card = removeBtn.closest(".extension");
    if (card) {
      card.remove();
    }
  });
}
setupRemove();

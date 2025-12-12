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
    if (link === attachedLink) return;
    if (btnOn.contains(link)) {
      this.dataset.mode = 1;
      link.classList.add("hidden");
      btnOff.classList.remove("hidden");
      attachedLink.style.backgroundColor = "#474a54";
    }
    if (btnOff.contains(link)) {
      link.classList.add("hidden");
      btnOn.classList.remove("hidden");
      this.dataset.mode = 0;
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
const extensionsCard = [];
for (let i = 1; i <= 12; i++) {
  const el = document.querySelector(`.ex${i}`);
  extensionsCard.push(el);
}
let active = [];
let inactive = [];

states.addEventListener("click", function (e) {
  const link = e.target;
  const parentLink = e.currentTarget;
  const siblings = link.closest(".states").querySelectorAll(".states p");
  const arraySiblings = [...siblings];

  // for active
  // if active is clicked
  // then filter off the cards with 1
});

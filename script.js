const tabs = document.querySelectorAll(".guide-tab");
const panels = document.querySelectorAll(".tab-panel");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    panels.forEach((panel) => panel.classList.remove("active"));
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

document.querySelector(".bookmark").addEventListener("click", (event) => {
  const button = event.currentTarget;
  button.classList.toggle("saved");
  button.style.background = button.classList.contains("saved") ? "#edf2ff" : "#fff";
  button.style.color = button.classList.contains("saved") ? "#3458c7" : "#8793a8";
});

document.querySelector(".play-button").addEventListener("click", (event) => {
  const person = document.querySelector(".person");
  person.animate(
    [
      { transform: "translateX(0) rotate(0)" },
      { transform: "translateX(8px) rotate(2deg)" },
      { transform: "translateX(0) rotate(0)" }
    ],
    { duration: 900, easing: "ease-in-out" }
  );
  event.currentTarget.animate(
    [{ transform: "scale(1)" }, { transform: "scale(.88)" }, { transform: "scale(1)" }],
    { duration: 280 }
  );
});

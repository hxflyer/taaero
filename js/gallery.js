(() => {
  const dialog = document.querySelector(".livery-dialog");
  if (!dialog || typeof dialog.showModal !== "function") return;

  const cards = [...document.querySelectorAll(".livery-card a[data-livery]")];
  const triggers = document.querySelectorAll("[data-livery]");
  const angleButtons = [...dialog.querySelectorAll("button[data-angle]")];
  const stage = dialog.querySelector(".livery-stage");
  const shot = dialog.querySelector("#livery-shot");
  const title = dialog.querySelector("#livery-name");
  const count = dialog.querySelector("#livery-count");
  const description = dialog.querySelector("#livery-description");
  const close = dialog.querySelector("[data-close]");
  const angles = {
    hero: { alt: "low front three-quarter view", width: 1720, height: 1050 },
    rear: { alt: "low rear three-quarter view", width: 1720, height: 1050 },
    high: { alt: "high front three-quarter view", width: 1720, height: 1050 },
    top: { alt: "overhead view", width: 1560, height: 590 },
    side: { alt: "side profile", width: 1560, height: 510 },
  };

  let selected = 0;
  let angle = "hero";
  let opener;

  function render() {
    const card = cards[selected];
    const name = card.querySelector("h3").textContent;
    const note = card.querySelector("p").textContent;
    const view = angles[angle];

    count.textContent = String(selected + 1).padStart(2, "0") + " / " + cards.length;
    title.textContent = name;
    description.textContent = note;
    shot.width = view.width;
    shot.height = view.height;
    shot.alt = name + " livery, " + view.alt;
    shot.src = "images/liveries/race/" + card.dataset.livery + "-" + angle + ".webp";
    stage.dataset.angle = angle;

    for (const button of angleButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.angle === angle));
    }
  }

  function step(direction) {
    selected = (selected + direction + cards.length) % cards.length;
    render();
  }

  for (const link of triggers) {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      selected = cards.findIndex((card) => card.dataset.livery === link.dataset.livery);
      angle = link.dataset.initialAngle || "hero";
      opener = link;
      render();
      dialog.showModal();
    });
  }

  for (const button of angleButtons) {
    button.addEventListener("click", () => {
      angle = button.dataset.angle;
      render();
    });
  }

  for (const button of dialog.querySelectorAll("[data-step]")) {
    button.addEventListener("click", () => step(Number(button.dataset.step)));
  }

  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => opener?.focus({ preventScroll: true }));
  dialog.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    }
  });
})();

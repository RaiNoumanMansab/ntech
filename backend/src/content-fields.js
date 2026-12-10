const blocks = document.querySelector("[data-content-blocks]");
const template = document.querySelector("[data-content-template]");
const add = document.querySelector("[data-add-block]");

if (blocks && template && add) {
  const update = () => { add.disabled = blocks.children.length >= 16; };
  add.addEventListener("click", () => {
    const block = template.content.cloneNode(true);
    const heading = block.querySelector("input");
    blocks.append(block);
    heading.focus();
    update();
  });
  blocks.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove-block]");
    if (button) {
      button.closest("fieldset").remove();
      add.focus();
      update();
    }
  });
  update();
}

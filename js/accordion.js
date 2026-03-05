
const Item = document.querySelectorAll(".accordion__item");

Item.forEach((item) => {
  const year = item.querySelector(".accordion__item--year");
  const answer = item.querySelector(".accordion__item--detail");


  year.addEventListener("click", () => {

    const open = item.classList.contains("active");


    Item.forEach((i) => {
      // remove active state
      i.classList.remove("active");
      //   reset max height into 0
      i.querySelector(".accordion__item--detail").style.maxHeight = null;
    });

    // if the clicked item was not open, then you need to add an active to manipulate it to css
    if (!open) {
      item.classList.add("active");

      //   we need to set max height dynamically based on its content
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

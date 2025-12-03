const buttons = document.querySelectorAll('.btn');
const boxes = document.querySelectorAll('.box');
const searchBox = document.querySelector("#Search");

searchBox.addEventListener('keyup', (e) => {
  const searchText = e.target.value.toLowerCase().trim();

  boxes.forEach((box) => {
    const data = box.dataset.item.toLowerCase();
    if (data.includes(searchText)) {
      box.style.display = '';
    } else {
      box.style.display = 'none';
    }
  });

  buttons.forEach((button) => {
    button.classList.remove('btn-clicked');
  });
  buttons[0].classList.add('btn-clicked');
});

buttons.forEach((button) => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    setActiveBtn(e);

    const btnfilter = e.target.dataset.filter.toLowerCase();

    boxes.forEach((box) => {
      const boxfilter = box.dataset.item.toLowerCase();

      if (btnfilter === 'all' || btnfilter === boxfilter) {
        box.style.display = '';
      } else {
        box.style.display = 'none';
      }
    });
  });
});

function setActiveBtn(e) {
  buttons.forEach((button) => {
    button.classList.remove('btn-clicked');
  });
  e.target.classList.add('btn-clicked');
}

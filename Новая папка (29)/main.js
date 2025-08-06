 const colorButton = document.getElementById('colorButton');
    const colorDiv = document.getElementById('colorDiv');

    colorButton.addEventListener('click', function() {
      // Генерируем случайный цвет в формате HEX
      const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
      colorDiv.style.backgroundColor = randomColor;
      // Выводим значение цвета в div
      colorDiv.textContent = randomColor;
    });
  
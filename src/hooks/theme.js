import { handler } from '_fns/custom_functions.js';

const toggleClass = (element, classElement, isActive) => element.classList.toggle(classElement, isActive);

export function darkMode(elements, dark, active){
  function updateTheme(isDark){
    if(elements.body) toggleClass(elements.body, dark, isDark);

    localStorage.setItem('theme', isDark);

    if(elements.toggle){
      toggleClass(elements.toggle, active, isDark)
    }

    [elements.gameStats].forEach(stats => {
      stats.forEach(element => {
        if(element) toggleClass(element, active, isDark)
      })
    });

    [elements.pairs].forEach(pair => {
      pair.forEach(element => {
        if(element) toggleClass(element, active, isDark)
      })
    });

    [elements.playerInfo].forEach(info => {
      info.forEach(element => {
        if(element) toggleClass(element, active, isDark)
      })
    });

    [elements.btnBgColor].forEach(button => {
      button.forEach(element => {
        if(element) toggleClass(element, active, isDark)
      })
    });

    [elements.gameBoard, elements.playerActions].forEach(border => {
      if(border) toggleClass(border, active, isDark)
    });

    [elements.players].forEach(player => {
      player.forEach(element => {
        if(element) toggleClass(element, active, isDark)
      })
    })
  }
  
  if(elements.toggle && elements.body){
    handler(elements.toggle, 'click', (event) => {
      event.stopPropagation();
      updateTheme(!elements.body.classList.contains(dark))
    })
  }

  const storage = localStorage.getItem('theme');
  updateTheme(storage === 'true');
}
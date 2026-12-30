(function (w, doc, undefined) {
  'use strict';
  const radios = document.querySelectorAll('input[type="radio"]');
  let i;
  const hideClass = 'hide-label';
  const keys = {
    TAB: 9,
    ESC: 27,
  };
  const hideLabel = function (el) {
    el.classList.add(hideClass);
  };

  for (i = 0; i <= radios.length; i++) {
    radios[i].addEventListener('keyup', function (e) {
      const keyCode = e.keyCode || e.which;

      switch (keyCode) {
        case keys.ESC:
          hideLabel(this);
          break;
      }
    });
    radios[i].addEventListener('blur', function (e) {
      if (this.classList.contains(hideClass)) {
        returnlabel(this);
      }
    });
  }
})(window, document);

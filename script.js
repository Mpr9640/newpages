(function () {
  // Scroll-spy for desktop TOC
  var clauses = Array.prototype.slice.call(document.querySelectorAll('.clause[id]'));
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));

  function setCurrent(id) {
    tocLinks.forEach(function (a) {
      a.classList.toggle('current', a.getAttribute('href') === '#' + id);
    });
    var select = document.getElementById('toc-select');
    if (select) select.value = id;
  }

  if ('IntersectionObserver' in window && clauses.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    );
    clauses.forEach(function (c) { observer.observe(c); });
  }

  // Mobile TOC dropdown
  var select = document.getElementById('toc-select');
  if (select) {
    select.addEventListener('change', function () {
      var target = document.getElementById(this.value);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // Print
  var printBtn = document.getElementById('print-btn');
  if (printBtn) {
    printBtn.addEventListener('click', function () { window.print(); });
  }
})();
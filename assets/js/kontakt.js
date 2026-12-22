// Mail und Telefon stehen nur kodiert im Quelltext. Auf Impressum und Datenschutz
// erscheinen sie sofort als Link, auf der Startseite nach Klick auf einen Knopf.
document.querySelectorAll('[data-k]').forEach(function (li) {
  var mail = li.dataset.art === 'mailto';
  function zeigen() {
    var wert = atob(li.dataset.k).split('').reverse().join('');
    var a = document.createElement('a');
    a.href = li.dataset.art + ':' + wert.replace(/ /g, '');
    a.textContent = wert;
    li.replaceChildren((mail ? 'E-Mail: ' : 'Telefon: '), a);
    return a;
  }
  if (li.parentElement.dataset.offen === 'true') { zeigen(); return; }
  var b = document.createElement('button');
  b.type = 'button';
  b.className = 'knopf';
  b.textContent = mail ? 'E-Mail-Adresse anzeigen' : 'Telefonnummer anzeigen';
  b.addEventListener('click', function () { zeigen().focus(); });
  li.replaceChildren(b);
});

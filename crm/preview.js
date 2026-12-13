// Filter the rows already rendered by Django. The review copy sends no form data.
(() => {
  const input = document.getElementById('searchbar');
  const rows = [...document.querySelectorAll('#result_list tbody tr')];
  for (const row of rows) {
    const card = row.querySelector('th a[href]');
    if (!card) continue;
    row.classList.add('preview-linked');
    row.addEventListener('click', event => {
      if (event.target.closest('a,button,select,input') || window.getSelection()?.toString()) return;
      card.click();
    });
  }
  if (!input || !rows.length) return;
  const notice = document.createElement('p');
  notice.setAttribute('role','status');
  notice.hidden = true;
  document.getElementById('toolbar').after(notice);
  input.addEventListener('input', () => {
    const query = input.value.trim().toLocaleLowerCase('uk');
    let count = 0;
    for (const row of rows) {
      row.hidden = !row.textContent.toLocaleLowerCase('uk').includes(query);
      if (!row.hidden) count++;
    }
    notice.textContent = count ? 'Знайдено: ' + count : 'Збігів немає';
    notice.hidden = !query;
  });
})();

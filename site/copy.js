document.querySelectorAll('button[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    const field = document.getElementById(button.dataset.copy);
    const status = button.nextElementSibling;
    const es = document.documentElement.lang === 'es';
    try {
      await navigator.clipboard.writeText(field.textContent);
      status.textContent = es ? 'Copiado' : 'Copied';
    } catch {
      const selection = getSelection();
      selection.selectAllChildren(field);
      status.textContent = es ? 'Presioná Ctrl+C' : 'Press Ctrl+C';
    }
    setTimeout(() => { status.textContent = ''; }, 2500);
  });
});
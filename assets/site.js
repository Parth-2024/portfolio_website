{
  // The loading screen plays once per visit. A click, a tap or any key skips it.
  const root = document.documentElement;
  if (root.classList.contains('loading')) {
    const finish = () => {
      root.classList.add('done');
      setTimeout(() => root.classList.remove('loading', 'done'), 600);
    };
    const timer = setTimeout(finish, 2700);
    for (const type of ['pointerdown', 'keydown'])
      addEventListener(type, () => { clearTimeout(timer); finish(); }, { once: true });
    try { sessionStorage.setItem('seen', '1'); } catch {}
  }

  const copy = document.getElementById('copy');
  if (copy) copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('parthjain2005@gmail.com');
      copy.textContent = 'Copied!';
    } catch {
      copy.textContent = 'Select the address to copy it';
    }
    setTimeout(() => { copy.textContent = 'Copy address'; }, 2500);
  });
}

// Sends each form to Web3Forms without leaving the page. Without script, the form posts normally.
for (const form of document.querySelectorAll('.form')) {
  form.noValidate = true;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const say = t => { form.querySelector('.status').textContent = t; };
    const bad = form.querySelector(':invalid');
    if (bad) {
      say(bad.type === 'email' && bad.value ? 'Check your email address.' : 'Fill in every box so I can reply.');
      bad.focus();
      return;
    }
    if (form.botcheck.checked) return;
    say('Sending…');
    try {
      const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!r.ok) throw 0;
      form.reset();
      say('Sent. Thank you.');
    } catch { say('That did not send. Try again, or message me on LinkedIn.'); }
  });
}

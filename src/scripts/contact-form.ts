type Field = HTMLInputElement | HTMLTextAreaElement;
type Status = 'success' | 'failure';

const form = document.querySelector<HTMLFormElement>('[data-form]')!;
const fields = [...form.querySelectorAll<Field>('[data-error]')];
const status = form.querySelector<HTMLElement>('[role=status]')!;
const button = form.querySelector<HTMLButtonElement>('[type=submit]')!;
const buttonLabel = button.textContent;

const reveal = (element: Element) =>
  element.scrollIntoView({ block: 'nearest', behavior: 'instant' });

const isEmpty = (field: Field) =>
  field instanceof HTMLInputElement && field.type === 'checkbox'
    ? !field.checked
    : !field.value.trim();

function showError(field: Field) {
  field.setAttribute('aria-invalid', 'true');
  if (field.hasAttribute('aria-describedby')) return;
  const error = document.createElement('span');
  error.className = 'field__error';
  error.id = `${field.name}-error`;
  error.textContent = field.dataset.error!;
  field.closest('.field')!.appendChild(error);
  field.setAttribute('aria-describedby', error.id);
}

function clearError(field: Field) {
  field.removeAttribute('aria-invalid');
  field.removeAttribute('aria-describedby');
  field.closest('.field')!.querySelector('.field__error')?.remove();
}

function validate(field: Field) {
  if (isEmpty(field)) showError(field);
  else clearError(field);
}

function showStatus(state: Status) {
  status.dataset.state = state;
  status.textContent = form.dataset[state]!;
  reveal(status);
}

function clearStatus() {
  delete status.dataset.state;
  status.textContent = '';
}

/** Shows the job picked on a service card as a removable tag. */
function initJobTag(tag: HTMLElement) {
  const input = tag.querySelector('input')!;
  const name = tag.querySelector('[data-job-name]')!;

  const setJob = (job: string) => {
    tag.hidden = !job;
    input.disabled = !job;
    input.value = job;
    name.textContent = job;
  };

  for (const link of document.querySelectorAll<HTMLElement>('[data-job]')) {
    link.addEventListener('click', () => setJob(link.dataset.job!));
  }
  tag.querySelector('[data-job-remove]')!.addEventListener('click', () => {
    setJob('');
    form.querySelector<HTMLElement>('[name=instrument]')?.focus();
  });
  form.addEventListener('reset', () => setJob(''));

  // Firefox restores the hidden input on reload, but not the tag.
  if (!input.disabled && input.value) setJob(input.value);
}

function whatsappMessage() {
  const data = new FormData(form);
  const valueOf = (name: string) => String(data.get(name) ?? '').trim();
  const brand = valueOf('brand');
  const details = [
    ['İş', valueOf('job')],
    ['Enstrüman', valueOf('instrument')],
    ['Marka/model', valueOf('model')],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n');
  const greeting = `Merhaba, ben ${valueOf('name')}${brand && ` (${brand})`}.`;
  return [greeting, valueOf('message'), details].filter(Boolean).join('\n\n');
}

function openWhatsapp() {
  const link = document.createElement('a');
  link.href = `${form.dataset.whatsapp}?text=${encodeURIComponent(whatsappMessage())}`;
  link.rel = 'noopener';
  // On a phone the app opens over this page; a computer gets a new tab.
  if (!matchMedia('(pointer: coarse)').matches) link.target = '_blank';
  link.click();
  showStatus('success');
}

let sending = false;
let startedAt = performance.now();

async function send() {
  const elapsed = form.querySelector<HTMLInputElement>('[name=elapsed]')!;
  sending = true;
  // Not `disabled`: that would drop keyboard focus.
  button.setAttribute('aria-disabled', 'true');
  button.textContent = 'Gönderiliyor…';
  elapsed.value = String(Math.round(performance.now() - startedAt));
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { accept: 'application/json' },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    form.reset();
    showStatus('success');
  } catch {
    showStatus('failure');
  } finally {
    sending = false;
    button.removeAttribute('aria-disabled');
    button.textContent = buttonLabel;
    elapsed.value = '';
    startedAt = performance.now();
  }
}

function submit() {
  if (sending) return;
  // Pressed again on the emptied form: keep the thank-you, show no errors.
  if (status.dataset.state === 'success' && fields.every(isEmpty)) {
    reveal(status);
    return;
  }
  clearStatus();
  fields.forEach(validate);
  const firstEmpty = fields.find(isEmpty);
  if (firstEmpty) {
    firstEmpty.focus();
    reveal(firstEmpty.closest('.field')!);
    return;
  }
  if (form.dataset.whatsapp) openWhatsapp();
  else send();
}

form.noValidate = true; // the browser's own messages are only for visitors without JavaScript
form.addEventListener('submit', (event) => {
  event.preventDefault();
  submit();
});
form.addEventListener('input', clearStatus);

for (const field of fields) {
  field.addEventListener('input', () => {
    if (field.hasAttribute('aria-invalid')) validate(field);
  });
}

const jobTag = form.querySelector<HTMLElement>('[data-job-tag]');
if (jobTag) initJobTag(jobTag);

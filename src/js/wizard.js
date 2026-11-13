import { Tab } from 'bootstrap';

export function setupWizard({
  formId,
  backButtonId,
  nextButtonId,
  submitLabel,
  validateStep,
  onStepChange,
  onSubmit,
  allowSkipping = true,
}) {
  const form = document.getElementById(formId);
  if (!form) return;

  const steps = [...form.querySelectorAll('.wizard-step')];
  const backButton = document.getElementById(backButtonId);
  const nextButton = document.getElementById(nextButtonId);
  const nextLabel = nextButton.querySelector('.label');
  const nextIcon = nextButton.querySelector('i');
  const paneOf = (step) => form.querySelector(step.dataset.bsTarget);
  const currentIndex = () => steps.findIndex((step) => step.classList.contains('active'));
  const validatePane = (index) => {
    const pane = paneOf(steps[index]);
    const invalidField = [...pane.querySelectorAll('input, select, textarea')]
      .find((field) => !field.checkValidity());

    if (invalidField) {
      invalidField.reportValidity();
      return false;
    }

    return true;
  };
  const validate = (index) => validatePane(index) && (!validateStep || validateStep(index, paneOf(steps[index])));

  const updateNavigation = () => {
    const index = currentIndex();
    const isLastStep = index === steps.length - 1;
    backButton.classList.toggle('d-none', index === 0);
    nextLabel.textContent = isLastStep ? submitLabel : 'Next';
    nextIcon.className = isLastStep ? 'bi bi-check-lg' : 'bi bi-arrow-right';
  };

  steps.forEach((step, index) => {
    step.addEventListener('show.bs.tab', (event) => {
      const current = currentIndex();
      if (index <= current) return;

      for (let stepIndex = current; stepIndex < index; stepIndex += 1) {
        if (!validate(stepIndex)) {
          event.preventDefault();
          return;
        }
      }

      if (!allowSkipping) {
        for (let stepIndex = current + 1; stepIndex < index; stepIndex += 1) {
          if (!steps[stepIndex].classList.contains('is-done')) {
            event.preventDefault();
            return;
          }
        }
      }
    });

    step.addEventListener('shown.bs.tab', () => {
      steps.forEach((item, stepIndex) => {
        item.classList.toggle('is-done', stepIndex < index);
      });
      updateNavigation();
      onStepChange?.(index);
    });
  });

  nextButton.addEventListener('click', () => {
    const index = currentIndex();
    if (index < steps.length - 1) {
      Tab.getOrCreateInstance(steps[index + 1]).show();
    } else {
      form.requestSubmit();
    }
  });

  backButton.addEventListener('click', () => {
    const index = currentIndex();
    if (index > 0) Tab.getOrCreateInstance(steps[index - 1]).show();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validate(currentIndex())) return;
    onSubmit();
  });

  updateNavigation();
}

import { setupWizard } from './wizard.js';

const ticketForm = document.getElementById('ticketForm');

if (ticketForm) {
  const updateReview = () => {
    const values = {
      requester: 'requesterName',
      email: 'requesterEmail',
      company: 'company',
      subject: 'subject',
      category: 'category',
      priority: 'priority',
      assignee: 'assignee',
      description: 'description',
    };

    Object.entries(values).forEach(([key, name]) => {
      ticketForm.querySelector(`[data-ticket-review="${key}"]`).textContent =
        ticketForm.elements[name].value.trim() || '—';
    });
  };

  setupWizard({
    formId: 'ticketForm',
    backButtonId: 'ticketBackBtn',
    nextButtonId: 'ticketNextBtn',
    submitLabel: 'Create Ticket',
    onStepChange: (index) => {
      if (index === ticketForm.querySelectorAll('.wizard-step').length - 1) updateReview();
    },
    onSubmit: () => {
      window.location.href = 'support-tickets.html';
    },
  });
}

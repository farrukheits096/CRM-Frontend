import { setupWizard } from './wizard.js';

const companyForm = document.getElementById('companyForm');

if (companyForm) {
  const fieldValue = (name) => companyForm.elements[name]?.value.trim() || '—';
  const logo = document.getElementById('companyLogo');
  const uploadBox = document.getElementById('companyLogoUploadBox');
  const logoError = document.getElementById('companyLogoError');
  const documents = document.getElementById('companyDocuments');
  const logoReview = companyForm.querySelector('[data-company-review="logo"]');
  const logoReviewImage = logoReview.querySelector('img');
  let logoPreviewUrl;

  const updateReview = () => {
    const phone = fieldValue('contactPhone');
    const selectedModules = [...companyForm.querySelectorAll('input[name="modules"]:checked')]
      .map((module) => module.value);
    const review = {
      name: fieldValue('companyName'),
      domain: fieldValue('companyDomain'),
      industry: fieldValue('industry'),
      registration: fieldValue('registrationNumber'),
      taxId: fieldValue('taxId'),
      address: [fieldValue('companyAddress'), fieldValue('city'), fieldValue('country')]
        .filter((value) => value !== '—')
        .join(', ') || '—',
      contact: fieldValue('contactName'),
      email: fieldValue('contactEmail'),
      phone: phone === '—' ? '—' : `${companyForm.elements.countryCode.value} ${phone}`,
      plan: fieldValue('plan'),
      status: fieldValue('companyStatus'),
      userLimit: fieldValue('userLimit'),
      timezone: fieldValue('timezone'),
      modules: selectedModules.join(', ') || 'None selected',
      documents: [...documents.files].map((file) => file.name).join(', ') || 'None uploaded',
    };

    Object.entries(review).forEach(([key, text]) => {
      companyForm.querySelector(`[data-company-review="${key}"]`).textContent = text;
    });

    logoReview.querySelector('span').textContent = logo.files[0]?.name || 'Not provided';
    logoReviewImage.hidden = !logoPreviewUrl;
    if (logoPreviewUrl) {
      logoReviewImage.src = logoPreviewUrl;
      logoReviewImage.alt = `${logo.files[0].name} preview`;
    } else {
      logoReviewImage.removeAttribute('src');
      logoReviewImage.alt = '';
    }
  };

  setupWizard({
    formId: 'companyForm',
    backButtonId: 'companyBackBtn',
    nextButtonId: 'companyNextBtn',
    submitLabel: 'Create Company',
    allowSkipping: false,
    onStepChange: (index) => {
      if (index === companyForm.querySelectorAll('.wizard-step').length - 1) updateReview();
    },
    onSubmit: () => {
      window.location.href = 'companies.html';
    },
  });

  logo.addEventListener('change', () => {
    const file = logo.files[0];
    logoError.classList.add('d-none');
    logoError.textContent = '';
    if (logoPreviewUrl) {
      URL.revokeObjectURL(logoPreviewUrl);
      logoPreviewUrl = undefined;
    }
    uploadBox.classList.remove('has-image');
    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      logoError.textContent = 'Choose a JPG, PNG, or WEBP image.';
    } else if (file.size > 2 * 1024 * 1024) {
      logoError.textContent = 'The logo must be 2MB or smaller.';
    }

    if (logoError.textContent) {
      logo.value = '';
      logoError.classList.remove('d-none');
      return;
    }

    logoPreviewUrl = URL.createObjectURL(file);
    uploadBox.querySelector('.upload-box__preview').src = logoPreviewUrl;
    uploadBox.classList.add('has-image');
  });

  window.addEventListener('pagehide', () => {
    if (logoPreviewUrl) URL.revokeObjectURL(logoPreviewUrl);
  }, { once: true });
}

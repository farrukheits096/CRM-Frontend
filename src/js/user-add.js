import { setupWizard } from './wizard.js';

const userForm = document.getElementById('userForm');

if (userForm) {
  const value = (name) => userForm.elements[name]?.value.trim() || '—';
  const updateReview = () => {
    const phone = value('phone');
    const photo = userForm.elements.profilePhoto;
    const photoReview = userForm.querySelector('[data-review="photo"]');
    const photoReviewImage = photoReview.querySelector('img');
    const permissions = userForm.querySelectorAll('input[name="perm"]:checked').length;
    const companies = [...userForm.querySelectorAll('input[name="companies"]:checked')]
      .map((company) => company.value);
    const review = {
      name: value('fullName'),
      email: value('email'),
      phone: phone === '—' ? '—' : `${userForm.elements.countryCode.value} ${phone}`,
      role: value('role'),
      status: value('status'),
      permissions: `${permissions} permission${permissions === 1 ? '' : 's'} selected`,
      companies: userForm.elements.scope.value === 'all' ? 'All companies' : companies.join(', ') || 'None selected',
    };

    Object.entries(review).forEach(([key, text]) => {
      userForm.querySelector(`[data-review="${key}"]`).textContent = text;
    });
    photoReview.querySelector('span').textContent = photo.files[0]?.name || 'Not provided';
    photoReviewImage.hidden = !photoPreviewUrl;
    if (photoPreviewUrl) {
      photoReviewImage.src = photoPreviewUrl;
      photoReviewImage.alt = `${photo.files[0].name} preview`;
    } else {
      photoReviewImage.removeAttribute('src');
      photoReviewImage.alt = '';
    }
  };

  setupWizard({
    formId: 'userForm',
    backButtonId: 'backBtn',
    nextButtonId: 'nextBtn',
    submitLabel: 'Submit',
    allowSkipping: false,
    onStepChange: (index) => {
      if (index === userForm.querySelectorAll('.wizard-step').length - 1) updateReview();
    },
    onSubmit: () => {
      window.location.href = 'users.html';
    },
  });

  const companyList = document.getElementById('companyList');
  userForm.querySelectorAll('input[name="scope"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      companyList.classList.toggle('d-none', userForm.elements.scope.value === 'all');
    });
  });

  const photo = document.getElementById('profilePhoto');
  const uploadBox = document.getElementById('uploadBox');
  let photoPreviewUrl;

  photo.addEventListener('change', () => {
    const file = photo.files[0];
    if (photoPreviewUrl) {
      URL.revokeObjectURL(photoPreviewUrl);
      photoPreviewUrl = undefined;
    }
    if (!file) return uploadBox.classList.remove('has-image');

    if (file.size > 2 * 1024 * 1024) {
      alert('Image must be 2MB or smaller.');
      photo.value = '';
      uploadBox.classList.remove('has-image');
      return;
    }
    photoPreviewUrl = URL.createObjectURL(file);
    uploadBox.querySelector('.upload-box__preview').src = photoPreviewUrl;
    uploadBox.classList.add('has-image');
  });

  window.addEventListener('pagehide', () => {
    if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl);
  }, { once: true });
}

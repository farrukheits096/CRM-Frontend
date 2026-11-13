import { setupWizard } from './wizard.js';

const form = document.getElementById('roleForm');

if (form) {
  const setReview = (key, value) => {
    form.querySelector(`[data-role-review="${key}"]`).textContent = value;
  };

  const updateReview = () => {
    const selectedColor = form.querySelector('input[name="roleColor"]:checked');
    const selectedPermissions = [...form.querySelectorAll('input[name="permissions"]:checked')];
    const selectedModules = [...form.querySelectorAll('input[name="modules"]:checked')];

    setReview('name', form.elements.roleName.value.trim() || '—');
    setReview('code', form.elements.roleCode.value.trim().toUpperCase() || '—');
    setReview('description', form.elements.roleDescription.value.trim() || '—');
    setReview('color', selectedColor.value);
    setReview('status', form.elements.roleStatus.checked ? 'Active' : 'Inactive');
    setReview('permissions', `${selectedPermissions.length} selected`);
    setReview('modules', selectedModules.map((module) => module.closest('label').querySelector('span').textContent).join(', ') || 'None selected');

    const colorReview = form.querySelector('.role-review-color');
    colorReview.dataset.color = selectedColor.value;
  };

  const validateStep = (index) => {
    if (index === 1) {
      const hasPermissions = form.querySelector('input[name="permissions"]:checked');
      document.getElementById('permissionsError').classList.toggle('d-none', !!hasPermissions);
      if (!hasPermissions) return false;
    }

    if (index === 2) {
      const hasModules = form.querySelector('input[name="modules"]:checked');
      document.getElementById('modulesError').classList.toggle('d-none', !!hasModules);
      if (!hasModules) return false;
    }

    return true;
  };

  form.querySelectorAll('input[name="permissions"]').forEach((permission) => {
    permission.addEventListener('change', () => {
      document.getElementById('permissionsError').classList.add('d-none');
    });
  });

  form.querySelectorAll('input[name="modules"]').forEach((module) => {
    module.addEventListener('change', () => {
      document.getElementById('modulesError').classList.add('d-none');
    });
  });

  setupWizard({
    formId: 'roleForm',
    backButtonId: 'roleBackBtn',
    nextButtonId: 'roleNextBtn',
    submitLabel: 'Create Role',
    validateStep,
    onStepChange: (index) => {
      if (index === form.querySelectorAll('.wizard-step').length - 1) updateReview();
    },
    onSubmit: () => {
      window.location.href = 'roles.html';
    },
  });
}

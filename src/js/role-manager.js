const page = document.getElementById('rolePermissions');

if (page) {
  const actions = ['view', 'create', 'edit', 'delete', 'export', 'approve'];
  const modules = ['leads', 'opportunities', 'quotations', 'invoice', 'umrah', 'accounts', 'reports', 'users', 'settings'];
  const full = () => Object.fromEntries(modules.map((m) => [m, [...actions]]));

  // Sample data per role: { module: [allowed actions] }  (replace with your API data later)
  const state = {
    'super-admin': full(),
    'company-admin': { ...full(), settings: ['view'] },
    'sales-executive': {
      leads: ['view', 'create', 'edit'],
      opportunities: ['view', 'create', 'edit'],
      quotations: ['view', 'create', 'edit'],
    },
    'reservation-officer': { umrah: ['view', 'create', 'edit'], quotations: ['view'], invoice: ['view'] },
    'operations-executive': { umrah: ['view', 'edit'], reports: ['view'] },
    finance: {
      invoice: ['view', 'create', 'edit', 'export', 'approve'],
      accounts: ['view', 'create', 'edit', 'export'],
      reports: ['view', 'export'],
    },
    agent: { leads: ['view', 'create'], quotations: ['view'] },
  };

  const boxes = [...page.querySelectorAll('input[type="checkbox"]')];
  const roleButtons = [...page.querySelectorAll('.role-list__item')];
  const title = document.getElementById('roleTitle');
  const saveBtn = document.getElementById('savePermsBtn');
  let current = page.querySelector('.role-list__item.active').dataset.role;

  // Tick the boxes that belong to the selected role
  const render = () => {
    boxes.forEach((box) => {
      const [module, action] = box.value.split('.');
      box.checked = !!state[current][module]?.includes(action);
    });
  };

  // Switch role (edits to the previous role are kept in memory)
  roleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      current = btn.dataset.role;
      roleButtons.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.toggleAttribute('aria-current', b === btn);
      });
      title.textContent = `${btn.textContent.trim()} Permissions`;
      render();
    });
  });

  // Remember every tick / untick
  boxes.forEach((box) => {
    box.addEventListener('change', () => {
      const [module, action] = box.value.split('.');
      const set = new Set(state[current][module] || []);
      box.checked ? set.add(action) : set.delete(action);
      state[current][module] = [...set];
    });
  });

  // Save
  saveBtn.addEventListener('click', () => {
    // TODO: send `state[current]` to your API here
    console.log(current, state[current]);

    const label = saveBtn.querySelector('.label');
    label.textContent = 'Saved';
    setTimeout(() => (label.textContent = 'Save Changes'), 1500);
  });

  render();
}

document.addEventListener('DOMContentLoaded', () => {

    // Run only on pages containing the Existing Client selector
    const clientSearch = document.getElementById('clientSearch');

    if (!clientSearch) return;

    const clientDirectory = document.getElementById('clientDirectory');
    const clientList = document.getElementById('clientList');
    const selectedClientView = document.getElementById('selectedClientView');
    const clientOptions = clientList.querySelectorAll('.existing-client-option');

    const changeClient = document.getElementById('changeClient');
    const selectedCustomerId = document.getElementById('selectedCustomerId');

    // Selected customer profile elements
    const selectedClientName = document.getElementById('selectedClientName');
    const selectedClientAvatar = document.getElementById('selectedClientAvatar');
    const selectedClientPhone = document.getElementById('selectedClientPhone');
    const selectedClientEmail = document.getElementById('selectedClientEmail');
    const selectedClientCompany = document.getElementById('selectedClientCompany');
    const selectedClientType = document.getElementById('selectedClientType');

    // Customer form inputs
    const firstNameInput = document.getElementById('existingClientFirstname');
    const lastNameInput = document.getElementById('existingClientLastname');
    const phoneInput = document.getElementById('existingClientPhone');
    const whatsappInput = document.getElementById('existingClientWhatsapp');
    const emailInput = document.getElementById('existingClientEmail');


    // Open customer dropdown
    const openClientDropdown = () => {
        clientList.classList.remove('d-none');
    };

    // Close customer dropdown
    const closeClientDropdown = () => {
        clientList.classList.add('d-none');
    };


    // Open dropdown on click or focus
    clientSearch.addEventListener('click', openClientDropdown);
    clientSearch.addEventListener('focus', openClientDropdown);


    // Search and filter customers
    clientSearch.addEventListener('input', function () {

        const searchValue = this.value.toLowerCase().trim();

        clientOptions.forEach(option => {

            const searchableText = [
                option.dataset.name,
                option.dataset.phone,
                option.dataset.email,
                option.dataset.company
            ].join(' ').toLowerCase();

            const isMatch = searchableText.includes(searchValue);

            option.classList.toggle('d-none', !isMatch);

        });

        openClientDropdown();

    });


    // Select customer
    clientOptions.forEach(option => {

        option.addEventListener('click', function () {

            const customer = this.dataset;

            const nameParts = (customer.name || '').trim().split(/\s+/);
            const firstName = nameParts.shift() || '';
            const lastName = nameParts.join(' ');

            // Update selected customer ID
            selectedCustomerId.value = customer.id || '';

            // Update customer profile
            selectedClientName.textContent = customer.name || '';
            selectedClientAvatar.textContent = firstName.charAt(0);
            selectedClientPhone.textContent = customer.phone || '';
            selectedClientEmail.textContent = customer.email || '';
            selectedClientCompany.textContent = customer.company || '';
            selectedClientType.textContent = customer.type || '';

            // Populate customer form fields
            firstNameInput.value = firstName;
            lastNameInput.value = lastName;
            phoneInput.value = customer.phone || '';
            whatsappInput.value = customer.phone || '';
            emailInput.value = customer.email || '';

            // Switch from directory to selected customer profile
            closeClientDropdown();
            clientDirectory.classList.add('d-none');
            selectedClientView.classList.remove('d-none');

        });

    });


    // Close dropdown when clicking outside
    document.addEventListener('click', function (e) {

        if (
            !clientDirectory.contains(e.target) ||
            selectedClientView.contains(e.target)
        ) {
            closeClientDropdown();
        }

    });


    // Change selected customer
    changeClient?.addEventListener('click', function () {

        // Hide selected customer profile
        selectedClientView.classList.add('d-none');

        // Show customer directory
        clientDirectory.classList.remove('d-none');

        // Reset search
        clientSearch.value = '';

        // Show all customers
        clientOptions.forEach(option => {
            option.classList.remove('d-none');
        });

        // Open dropdown
        openClientDropdown();

        // Focus search field
        clientSearch.focus();

    });

});

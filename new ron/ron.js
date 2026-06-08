/**
 * Ron Contractors (U) LTD - Enterprise Web Code
 * Manages intro screen clearing rules and the dynamic client application processing forms.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Welcome Animation Logic Sequence
    const introOverlay = document.getElementById('welcome-overlay');
    if (introOverlay) {
        setTimeout(() => {
            introOverlay.classList.add('hide-layer');
        }, 2400); // Overlay clears smoothly when the custom CSS fill finish bar target hits full width
    }
});

/**
 * Handles Tab Toggling between Order and Complaint Panels in contact.html
 * @param {string} targetFormType - Type selection value ('order' or 'complaint')
 */
function toggleFormView(targetFormType) {
    const orderForm = document.getElementById('portal-form-order');
    const complaintForm = document.getElementById('portal-form-complaint');
    const tabOrder = document.getElementById('btn-tab-order');
    const tabComplaint = document.getElementById('btn-tab-complaint');

    if (!orderForm || !complaintForm) return;

    if (targetFormType === 'order') {
        orderForm.classList.add('active');
        complaintForm.classList.remove('active');
        tabOrder.classList.add('active');
        tabComplaint.classList.remove('active');
    } else {
        complaintForm.classList.add('active');
        orderForm.classList.remove('active');
        tabComplaint.classList.add('active');
        tabOrder.classList.remove('active');
    }
}

/**
 * Intercepts submission payloads, parses transaction information details, and reads out confirmation.
 * @param {Event} event - Standard browser interface contextual action payload
 * @param {string} messageType - Identification label context parameter string
 */
function submitPortalForm(event, messageType) {
    event.preventDefault();

    const noticeBox = document.getElementById('status-notification');
    if (!noticeBox) return;

    let targetClientName = '';
    
    if (messageType === 'Order') {
        targetClientName = document.getElementById('order-name').value;
    } else {
        targetClientName = document.getElementById('comp-name').value;
    }

    const currentClock = new Date().toLocaleTimeString();

    // Render verification text readout window block smoothly
    noticeBox.classList.remove('hidden');
    noticeBox.innerHTML = `
        <strong><i class="fa-solid fa-square-check"></i> System Transmission Success!</strong><br>
        <small>Logged at: ${currentClock}</small><br><br>
        Thank you, <b>${targetClientName}</b>. Your formal <b>${messageType} Document Submission</b> has been processed cleanly into the <b>Ron Contractors (U) Ltd</b> corporate workspace. Our engineering desk will issue an official response within 24 business hours.
    `;

    // Visual scroll track update execution reset
    noticeBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Clear targeted transaction elements systematically
    event.target.reset();
}


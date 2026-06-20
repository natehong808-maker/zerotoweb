document.addEventListener('DOMContentLoaded', () => {
    const leadForm = document.getElementById('leadForm');
    const submitBtn = document.getElementById('submitBtn');
    const formStatus = document.getElementById('formStatus');

    leadForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Disable button
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Sending...';

        const formData = new FormData(leadForm);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch('/submit-lead', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (result.success) {
                formStatus.textContent = 'Thank you! We have received your inquiry.';
                formStatus.className = 'mt-4 text-center text-green-600 font-bold';
                leadForm.reset();
            } else {
                throw new Error(result.message || 'Something went wrong.');
            }
        } catch (error) {
            console.error('Submission error:', error);
            formStatus.textContent = 'Oops! ' + error.message;
            formStatus.className = 'mt-4 text-center text-red-600 font-bold';
        } finally {
            formStatus.classList.remove('hidden');
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Send Inquiry';
        }
    });
});

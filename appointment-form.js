document.addEventListener('DOMContentLoaded', function () {
  const forms = document.querySelectorAll('form[data-appointment-form], form#appointmentForm');

  forms.forEach(function (form) {
    const dateInput = form.querySelector('input[name="appointmentDate"]');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.setAttribute('min', today);
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const formData = new FormData(form);
      const name = (formData.get('name') || '').toString().trim();
      const phone = (formData.get('phone') || '').toString().trim();
      const email = (formData.get('email') || '').toString().trim();
      const hospital = (formData.get('hospital') || '').toString().trim();
      const appointmentDate = (formData.get('appointmentDate') || '').toString().trim();
      const appointmentTime = (formData.get('appointmentTime') || '').toString().trim();
      const symptoms = (formData.get('symptoms') || '').toString().trim();

      if (!name || name.length < 2) {
        showFeedback(form, 'error', 'Please enter a valid name.');
        return;
      }

      const phoneDigits = phone.replace(/\D/g, '');
      if (!/^[6-9]\d{9}$/.test(phoneDigits)) {
        showFeedback(form, 'error', 'Please enter a valid 10-digit Indian phone number.');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFeedback(form, 'error', 'Please enter a valid email address.');
        return;
      }

      const hospitalInput = form.querySelector('[name="hospital"]');
      if (hospitalInput && !hospital) {
        showFeedback(form, 'error', 'Please select a hospital location.');
        return;
      }

      if (!appointmentDate) {
        showFeedback(form, 'error', 'Please choose a preferred date.');
        return;
      }

      if (!appointmentTime) {
        showFeedback(form, 'error', 'Please choose a preferred time.');
        return;
      }

      if (!symptoms || symptoms.length < 5) {
        showFeedback(form, 'error', 'Please describe your symptoms or concerns briefly.');
        return;
      }

      const appointment = {
        id: Date.now(),
        name,
        phone,
        email,
        hospital: hospital || undefined,
        appointmentDate,
        appointmentTime,
        symptoms,
        bookedDate: new Date().toLocaleString(),
        status: 'Pending'
      };

      const appointments = JSON.parse(localStorage.getItem('doctorAppointments') || '[]');
      appointments.push(appointment);
      localStorage.setItem('doctorAppointments', JSON.stringify(appointments));

      const locationString = hospital ? ` at ${hospital}` : '';
      showFeedback(form, 'success', `Appointment requested successfully for ${appointmentDate} at ${appointmentTime}${locationString}.`);
      form.reset();
      
      // Trigger a change event to reset dynamic scheduling defaults if form reset didn't do it
      const hospitalSelect = form.querySelector('select[name="hospital"]');
      if (hospitalSelect) {
        hospitalSelect.dispatchEvent(new Event('change'));
      }
    });
  });

  function showFeedback(form, type, message) {
    const statusBox = form.querySelector('.appointment-status');
    if (!statusBox) return;

    statusBox.classList.remove('hidden', 'form-feedback-error', 'form-feedback-success');
    statusBox.classList.add(type === 'success' ? 'form-feedback-success' : 'form-feedback-error');
    statusBox.textContent = message;
    statusBox.style.display = 'block';
  }
});

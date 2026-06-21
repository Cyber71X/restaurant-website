document.addEventListener("DOMContentLoaded", function () {
    // 1. Current Date & Time Update
    function updateDateTime() {
        const dateTimeSpan = document.getElementById("current-date-time");
        if (dateTimeSpan) {
            const now = new Date();
            dateTimeSpan.textContent = now.toLocaleString();
        }
    }
    setInterval(updateDateTime, 1000); // Update every second
    updateDateTime();

    // 2. Reservation Form Submission Popup
    const resForm = document.getElementById("reservationForm");
    if (resForm) {
        resForm.addEventListener("submit", function (e) {
            e.preventDefault(); // Prevent actual page reload
            
            // Fetch values for the confirmation summary
            const name = document.getElementById("resName").value;
            const date = document.getElementById("resDate").value;
            const time = document.getElementById("resTime").value;
            const guests = document.getElementById("resGuests").value;

            // Inject into Modal
            document.getElementById("summaryName").textContent = name;
            document.getElementById("summaryDetails").textContent = `${guests} guests on ${date} at ${time}`;

            // Trigger Bootstrap Modal
            const confirmationModal = new bootstrap.Modal(document.getElementById('confirmationModal'));
            confirmationModal.show();
            
            resForm.reset();
        });
    }
});
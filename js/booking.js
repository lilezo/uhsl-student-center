document.addEventListener('DOMContentLoaded', () => {
  const bookingForm = document.getElementById('room-booking-form');
  const alertBox = document.getElementById('form-alert');
  const dateInput = document.getElementById('reservationDate');
  const tbody = document.getElementById('reservations-tbody');
  const resetScheduleBtn = document.getElementById('reset-schedule-btn');

  const ROOMS = {
    'room-101': 'Cougar Quiet Study Room A',
    'room-102': 'Collaborative Tech Lab B',
    'room-201': 'Executive Conference Room',
    'room-205': 'Multipurpose Student Org Hall',
    'room-210': 'Esports & Digital Media Lounge'
  };

  /** Formats a Date as YYYY-MM-DD in local time so date limits match the user's calendar day. */
  function formatLocalDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function getLocalTodayDate() {
    return formatLocalDate(new Date());
  }

  function getFutureDateString(daysAhead) {
    const date = new Date();
    date.setDate(date.getDate() + daysAhead);
    return formatLocalDate(date);
  }

  function createDefaultBookings() {
    return [
      {
        confirmationId: 'CONF-8821',
        fullName: 'Jane Doe',
        cougarNetEmail: 'jdoe@cougarnet.uh.edu',
        peopleSoftId: '1234567',
        roomId: 'room-101',
        roomName: ROOMS['room-101'],
        reservationDate: getFutureDateString(3),
        timeSlot: '10:00 AM - 12:00 PM',
        purpose: 'Senior Project Study Group'
      },
      {
        confirmationId: 'CONF-5412',
        fullName: 'Marcus Vance',
        cougarNetEmail: 'mvance@uh.edu',
        peopleSoftId: '7654321',
        roomId: 'room-102',
        roomName: ROOMS['room-102'],
        reservationDate: getFutureDateString(5),
        timeSlot: '02:00 PM - 04:00 PM',
        purpose: 'CIS 2336 Group Coding Sprint'
      }
    ];
  }

  const STORAGE_KEY = 'uhsl_room_bookings';
  let memoryBookings = createDefaultBookings();

  function getBookings() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          memoryBookings = parsed;
          return parsed;
        }
      }
    } catch (err) {
      // Fallback to session in-memory storage if localStorage is restricted
    }
    return [...memoryBookings];
  }

  function saveBookings(bookings) {
    memoryBookings = [...bookings];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch (err) {
      // Continue using memoryBookings when localStorage cannot persist
    }
  }

  function generateConfirmationId(existingBookings) {
    let id;
    do {
      id = 'CONF-' + Math.floor(1000 + Math.random() * 9000);
    } while (existingBookings.some(b => b.confirmationId === id));
    return id;
  }

  function renderReservationsTable() {
    if (!tbody) return;
    const bookings = getBookings();
    tbody.innerHTML = '';

    if (bookings.length === 0) {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = 6;
      td.style.textAlign = 'center';
      td.style.color = 'var(--uh-gray)';
      td.style.padding = '1.5rem';
      td.textContent = 'No active reservations recorded.';
      tr.appendChild(td);
      tbody.appendChild(tr);
      return;
    }

    bookings.forEach(booking => {
      const tr = document.createElement('tr');

      const confTd = document.createElement('td');
      const strong = document.createElement('strong');
      strong.textContent = booking.confirmationId;
      confTd.appendChild(strong);

      const roomTd = document.createElement('td');
      roomTd.textContent = booking.roomName || ROOMS[booking.roomId] || booking.roomId;

      const dateTd = document.createElement('td');
      dateTd.textContent = booking.reservationDate;

      const slotTd = document.createElement('td');
      slotTd.textContent = booking.timeSlot;

      const nameTd = document.createElement('td');
      nameTd.textContent = booking.fullName;

      const statusTd = document.createElement('td');
      const badge = document.createElement('span');
      badge.className = 'status-badge';
      badge.textContent = 'Confirmed';
      statusTd.appendChild(badge);

      tr.append(confTd, roomTd, dateTd, slotTd, nameTd, statusTd);
      tbody.appendChild(tr);
    });
  }

  function setMinDate() {
    if (dateInput) {
      dateInput.min = getLocalTodayDate();
    }
  }

  setMinDate();
  renderReservationsTable();

  if (resetScheduleBtn) {
    resetScheduleBtn.addEventListener('click', () => {
      if (confirm('Reset reservation schedule to default sample data?')) {
        saveBookings(createDefaultBookings());
        renderReservationsTable();
        showAlert('Schedule reset to default sample bookings.', 'success');
      }
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      hideAlert();

      const fullName = document.getElementById('fullName').value.trim();
      const cougarNetEmail = document.getElementById('cougarNetEmail').value.trim();
      const peopleSoftId = document.getElementById('peopleSoftId').value.trim();
      const roomId = document.getElementById('roomId').value;
      const reservationDate = document.getElementById('reservationDate').value;
      const timeSlot = document.getElementById('timeSlot').value;
      const purpose = document.getElementById('purpose').value.trim();

      if (!fullName) {
        showAlert('Please enter your full name.', 'error');
        return;
      }

      const emailRegex = /^[a-zA-Z0-9._%+-]+@(cougarnet\.)?uh\.edu$/i;
      if (!emailRegex.test(cougarNetEmail)) {
        showAlert('CougarNet email must end in @cougarnet.uh.edu or @uh.edu.', 'error');
        return;
      }

      const psidRegex = /^\d{7}$/;
      if (!psidRegex.test(peopleSoftId)) {
        showAlert('PeopleSoft ID must be exactly 7 numeric digits.', 'error');
        return;
      }

      if (!roomId || !ROOMS[roomId]) {
        showAlert('Please select one of the 5 student center rooms.', 'error');
        return;
      }

      if (!reservationDate) {
        showAlert('Please choose a valid reservation date.', 'error');
        return;
      }

      if (reservationDate < getLocalTodayDate()) {
        showAlert('Reservation date cannot be in the past.', 'error');
        return;
      }

      if (!timeSlot) {
        showAlert('Please select a reservation time block.', 'error');
        return;
      }

      const currentBookings = getBookings();

      const conflict = currentBookings.find(b =>
        b.roomId === roomId &&
        b.reservationDate === reservationDate &&
        b.timeSlot === timeSlot
      );

      if (conflict) {
        showAlert(
          `Scheduling conflict: ${ROOMS[roomId]} is already reserved for ${timeSlot} on ${reservationDate}. Please select another time or room.`,
          'error'
        );
        return;
      }

      const newBooking = {
        confirmationId: generateConfirmationId(currentBookings),
        fullName,
        cougarNetEmail,
        peopleSoftId,
        roomId,
        roomName: ROOMS[roomId],
        reservationDate,
        timeSlot,
        purpose: purpose || 'General Use'
      };

      currentBookings.push(newBooking);
      saveBookings(currentBookings);
      renderReservationsTable();

      showAlert(
        `Reservation Confirmed! Confirmation ID: ${newBooking.confirmationId} for ${newBooking.roomName} on ${newBooking.reservationDate} (${newBooking.timeSlot}).`,
        'success'
      );

      bookingForm.reset();
      setMinDate();
    });
  }

  function showAlert(msg, type) {
    if (!alertBox) return;
    alertBox.textContent = msg;
    alertBox.className = type === 'success' ? 'alert alert-success' : 'alert alert-error';
    alertBox.style.display = 'block';
    alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function hideAlert() {
    if (!alertBox) return;
    alertBox.style.display = 'none';
    alertBox.className = 'alert';
    alertBox.textContent = '';
  }
});

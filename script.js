document.addEventListener('DOMContentLoaded', function() {
  const calendarEl = document.getElementById('calendar');

  const savedEvents = JSON.parse(localStorage.getItem('myEvents')) || [];

  const calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: 'dayGridMonth',
    editable: true,
    selectable: true,
    events: savedEvents,
    select: function(info) {
      const title = prompt('Nuovo evento:');
      if (title) {
        const event = {
          title: title,
          start: info.startStr,
          end: info.endStr,
          allDay: info.allDay
        };
        calendar.addEvent(event);

        // Salva nel localStorage
        savedEvents.push(event);
        localStorage.setItem('myEvents', JSON.stringify(savedEvents));
      }
      calendar.unselect();
    }
  });

  calendar.render();
});

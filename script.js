let events = [
    {
        name: "Food Gala",
        date: "2026-07-15",
        description: "Delicious food and drinks."
    },
    {
        name: "Sports Tournament",
        date: "2026-08-20",
        description: "Live sports competitions."
    },
    {
        name: "Music Festival",
        date: "2025-01-10",
        description: "Annual Music event with live performances."
    }
];

const eventList = document.getElementById("event-list");
const eventForm = document.getElementById("event-form");
const warningMessage = document.getElementById("warning-message");
const searchInput = document.getElementById("search");

function displayEvents(eventArray = events) {
    eventList.innerHTML = "";
    
    eventArray.forEach((event, index) => {
        const card = document.createElement("div");
        card.classList.add("event-card");

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const eventDate = new Date(event.date);

        if (eventDate < today) {
            card.classList.add("past");
        } else {
            card.classList.add("upcoming");
        }

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
            <button class="delete-btn" onclick="deleteEvent(${index})">Delete</button>
        `;
        
        eventList.appendChild(card);
    });
}

eventForm.addEventListener("submit", function (e) {
    e.preventDefault();
    
    const name = document.getElementById("event-name").value.trim();
    const date = document.getElementById("event-date").value;
    const description = document.getElementById("event-description").value.trim();

    // Data verification conditional structure
    if (!name || !date || !description) {
        warningMessage.textContent = "Please fill all fields.";
        return;
    }

    warningMessage.textContent = "";
    events.push({ name, date, description });
    
    events.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    displayEvents();
    eventForm.reset();
});

function deleteEvent(index) {
    events.splice(index, 1);
    displayEvents();
}

searchInput.addEventListener("input", function () {
    const searchValue = this.value.toLowerCase();
    
    const filteredEvents = events.filter(event =>
        event.name.toLowerCase().includes(searchValue) || event.date.includes(searchValue)
    );
    
    displayEvents(filteredEvents);
});

events.sort((a, b) => new Date(a.date) - new Date(b.date));
displayEvents();
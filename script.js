document.addEventListener("DOMContentLoaded", function () 
{
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const eventCards = document.querySelectorAll(".event-card");
    const emptyMessage = document.getElementById("emptyMessage");
    const registrationForm = document.getElementById("registrationForm");
    const formMessage = document.getElementById("formMessage");
   function filterEvents()
   {
        const searchText = searchInput.value.toLowerCase().trim();
        const selectedCategory = categoryFilter.value.toLowerCase().trim();
       
       let visibleCount = 0;
            eventCards.forEach(function (card) 
            {
            const eventText = card.textContent.toLowerCase();
            const categoryElement = card.querySelector(".event-category, .category");
            const eventCategory = (card.dataset.category || (categoryElement ? categoryElement.textContent : "")).toLowerCase().trim();
            const matchesSearch = eventText.includes(searchText);
            const matchesCategory = selectedCategory === "all" || selectedCategory === "all categories" || selectedCategory === "" || eventCategory === selectedCategory || eventText.includes(selectedCategory);

            if (matchesSearch && matchesCategory)
            {
                card.style.display = "";
                visibleCount++;
            } 
            else
            {
                card.style.display = "none";
            }
        });
        if (emptyMessage) 
        {
            emptyMessage.style.display = visibleCount === 0 ? "block" : "none";
        }
    }
    if (searchInput) 
    {
        searchInput.addEventListener("input", filterEvents);
    }
    if (categoryFilter) 
    {
        categoryFilter.addEventListener("change", filterEvents);
    }
        document.querySelectorAll(".details-btn").forEach(function (button)
        {
        button.addEventListener("click", function () 
        {
            const eventCard = button.closest(".event-card");
            if (!eventCard) 
                return;
            const eventTitle = eventCard.querySelector("h3");
            const eventDescription = eventCard.querySelector("p");
            const title = eventTitle ? eventTitle.textContent : "Event Details";
            const description = eventDescription ? eventDescription.textContent : "More information about this event.";
            alert(title + "\n\n" + description);
        });
    });
    if (registrationForm) 
    {
        registrationForm.addEventListener("submit", function (event) 
        {
            event.preventDefault();
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            if (name.length < 2)
            {
                showMessage("Please enter a valid name.", "error");
                return;
            }
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) 
            {
                showMessage("Please enter a valid email address.", "error");
                return;
            }
            const phonePattern = /^\+?[0-9\s-]{7,15}$/;
            if (!phonePattern.test(phone)) 
            {
                showMessage("Please enter a valid phone number.", "error");
                return;
            }
            showMessage
            (
                "Registration successful! Thank you for registering.",
                "success"
            );
            registrationForm.reset();
        });
    }
    function showMessage(message, type) 
    {
        if (!formMessage) 
            return;
        formMessage.textContent = message;
        formMessage.style.color = type === "success" ? "green" : "red";
    }
});

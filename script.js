$(document).ready(function() {
    
    $("#dark-mode-toggle").on("click", function() {
        // This targets the body and adds/removes the .dark-theme class
        $("body").toggleClass("dark-theme");
        
        // Update button icon/text based on state
        if ($("body").hasClass("dark-theme")) {
            $(this).text("☀️ Light Mode");
        } else {
            $(this).text("🌙 Dark Mode");
        }
    });
    

    // --- 2. HIRE ME POP-UP PANEL ---
    // Show panel with animation
    $("#btn-hire-me").on("click", function() {
        $("#hire-me-panel").fadeIn(300);
    });

    // Hide panel when clicking the X
    $("#close-panel").on("click", function() {
        $("#hire-me-panel").fadeOut(300);
    });

    // Hide panel if clicking outside the white box
    $(window).on("click", function(event) {
        if ($(event.target).is("#hire-me-panel")) {
            $("#hire-me-panel").fadeOut(300);
        }
    });

    // NEW INDEPENDENT FUNCTIONALITY: Direct "You're Hired" Email
    $("#hire-me-panel .ui-btn").on("click", function(e) {
        // Ask for details via browser prompts instead of the form
        const senderName = prompt("Please enter your Name:");
        const senderContact = prompt("Please enter your Contact Details (Email or Phone):");

        if (senderName && senderContact) {
            const recipient = "loyalyan02@gmail.com";
            const subject = encodeURIComponent("You're Hired!");
            const body = encodeURIComponent(
                `Hello Lyan Marc,\n\n` +
                `This is ${senderName}. I would like to inform you that you're hired!\n\n` +
                `Contact Details: ${senderContact}\n\n` +
                `Sent via Interactive Resume Portfolio.`
            );

            // Update the link and let the click proceed
            $(this).attr("href", `mailto:${recipient}?subject=${subject}&body=${body}`);
        } else {
            // If they cancel the prompt, don't open the email
            alert("Information required to send the 'Hired' message.");
            e.preventDefault();
        }
    });
    // --- JAVASCRIPT FEATURE 1: Personalization (Prompt) ---
    const userName = prompt("Welcome! Please enter your name:");
    const greetingEl = document.getElementById("visitor-greeting");
    if (userName) {
        greetingEl.textContent = `Viewing as: ${userName}`;
        greetingEl.style.color = "#3498db";
    }

    // --- JAVASCRIPT FEATURE 2: Create & Append Elements (Data Load) ---
    const projects = [
        { name: "Airline Management", lang: "Java" },
        { name: "Airline Database", lang: "MYSQL" }
    ];
    const projectBox = document.getElementById("dynamic-projects");
    
    projects.forEach(item => {
        const div = document.createElement("div");
        div.className = "proj-card";
        div.innerHTML = `<strong>${item.name}</strong> - <span>${item.lang}</span>`;
        projectBox.appendChild(div);
    });

    // --- JAVASCRIPT FEATURE 3: Search/Filter Logic ---
    const filterInput = document.getElementById("skill-filter");
    filterInput.addEventListener("keyup", function() {
        const val = this.value.toLowerCase();
        const items = document.querySelectorAll("#skill-list li");
        
        items.forEach(li => {
            li.style.display = li.textContent.toLowerCase().includes(val) ? "" : "none";
        });
    });

    // --- JQUERY INTERACTION 1: Toggle Details with Slide ---
    $("#btn-toggle-edu").on("click", function() {
        $("#edu-details").slideToggle(300, function() {
            // Callback: change text using .text() method
            const isVisible = $("#edu-details").is(":visible");
            $("#btn-toggle-edu").text(isVisible ? "Hide Details" : "Show Details");
        });
    });

    // --- JQUERY INTERACTION 2: Highlighting (Selectors + Class Update) ---
    $(".proj-card").on("mouseenter", function() {
        $(this).addClass("highlight");
    }).on("mouseleave", function() {
        $(this).removeClass("highlight");
    });
    $("#resume-contact-form").on("submit", function(event) {
        event.preventDefault(); // Prevent page reload

        // Get values using .val()
        const name = $("#visitor-name").val().trim();
        const email = $("#visitor-email").val().trim();
        const message = $("#visitor-message").val().trim();
        const $status = $("#form-status");

        // Basic Validation Logic
        if (name === "" || message === "") {
            $status.html("Please fill out all fields.").css("color", "#e74c3c");
            $("input, textarea").addClass("error-border");
        } else if (!email.includes("@")) {
            $status.html("Please enter a valid email address.").css("color", "#e74c3c");
            $("#visitor-email").addClass("error-border");
        } else {
            // SUCCESS
            $status.html("Thank you, " + name + "! Your message has been sent.").addClass("success-text");
            $(this).find("input, textarea").removeClass("error-border").val(""); // Clear form
            
            // Interaction: Briefly hide the button to show processing
            $("#btn-send").hide().fadeIn(2000);
        }
    });

    // Remove error highlights when user starts typing again
    $("input, textarea").on("keyup", function() {
        $(this).removeClass("error-border");
    });
    
});
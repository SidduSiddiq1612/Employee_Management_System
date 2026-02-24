function initCollapsibleContent() {

    let mode = "single";

    const singleData = [
        {
            title: "Know your goals and Prioritize Wisely",
            content: "What are your priorities for the day? Make a list of your priorities and plan your day. The tasks of the day must be outlined with the most important and urgent ones on top.<br> Likewise, determine your short-term and long-term goals and evaluate your progress frequently."
            
        },
        {
            title: "Be focused and Eliminate Distractions",
            content: "Are you really present physically and mentally. Try to block out all distractions so that you have"
        },
        {
            title: "Choose the right mentor to Succeed in career",
            content: "There is a big difference between a mentor and a coach <br> Mentoring is a long-term process based on mutual trust and respect. Coaching, on the other hand, is for a short period of time. <br> The topmost priority of a mentor is to help develop skills that are not just relevant for the mentees in their present job, but also for the future. A mentor has the first-hand experience in the industry"
        }
    ];

    const multipleData = [
        {
            title: "Collaborate with Colleagues",
            content: "Teach and learn from each other <br>Collaborate on lesson plans-Two minds are better than one.<br>Build your own social network <br>Get feedback regularly<br>Work together to solve problems<br>Become a teacher-leader<br>Adopt a team mentality<br>Ask for help<br>Find a mentor<br>Be open to new ideas"
        },
        {
            title: "Learn Anything Quickly",
            content: "Learn by doing. Always play with the code while learning1.<br>Ask for help. You’ll need it<br>TEACH SOMEONE ELSE<br>FOCUS ON THE 20%<br>Identifying the problem that needs solving<br>Seek out more online resources. There’s a wealth of content<br>Don’t just read the sample code. Tinker with it!<br>Take breaks when debugging<br>Keep Calm and Keep On Coding"
        },
        {
            title: "Reasons People Give Up Early",
            content: "They want the outcome more than they want to obtain a skill<br>They do not have the discipline to stick with their idea long enough to see it live<br>They get distracted by what someone else is doing<br>They don't believe in themselves enough.<br>They fail once--and never try again<br>They don't learn how to discipline themselves<br>They care more about the end result, not the process<br>They surround themselves with people who are a negative influence.<br>They would rather settle for short-term rewards<br>They don't have a guaranteed path to achieve success<br>They don’t have the discipline to work hard enough<br>They become distracted by other aspects of their life<br>They don't know that failure is normal"
        },
        {
            title: "Signs of Settling For Less in Life",
            content: "You are always tired<br>You keep saying after<br>You don’t think you can<br>You think a lot, but do little<br>You are playing small and you think it’s OK<br>WhatsApp, Facebook, and TV are the highlight of your day<br>You are not ready to break comfort<br>You rely on escapism<br>You have the exact same friends<br>You have no idea what you want<br>You don't think you deserve better"
        }
    ];

    const container = document.getElementById("accordionContainer");
    const tabs = document.querySelectorAll(".collapse-tab");

    function renderAccordion(data) {

        container.innerHTML = "";

        data.forEach((item, index) => {

            const acc = document.createElement("div");
            acc.className = "accordion-item";

            acc.innerHTML = `
                <div class="accordion-header" data-index="${index}">
                    ${item.title}
                    <span class="accordion-icon">+</span>
                </div>
                <div class="accordion-body">${item.content}</div>
            `;

            container.appendChild(acc);
        });
    }

    function toggleAccordion(index) {

    const items = document.querySelectorAll(".accordion-item");
    const current = items[index];
    const icon = current.querySelector(".accordion-icon");

    const isAlreadyOpen = current.classList.contains("active");

    /* SINGLE MODE */
    if (mode === "single") {

        // First close ALL items
        items.forEach(item => {
            item.classList.remove("active");
            item.querySelector(".accordion-icon").textContent = "+";
        });

        // If it was NOT already open, open it
        if (!isAlreadyOpen) {
            current.classList.add("active");
            icon.textContent = "−";
        }

    } else {

        /* MULTIPLE MODE (unchanged behavior) */
        current.classList.toggle("active");
        icon.textContent =
            current.classList.contains("active") ? "−" : "+";
    }
}


    /* TAB CLICK */
    tabs.forEach(tab => {
        tab.addEventListener("click", function () {

            tabs.forEach(t => t.classList.remove("active"));
            this.classList.add("active");

            mode = this.getAttribute("data-type");

            renderAccordion(
                mode === "single" ? singleData : multipleData
            );
        });
    });

    /* ACCORDION CLICK */
    container.addEventListener("click", function (e) {

        const header = e.target.closest(".accordion-header");
        if (!header) return;

        const index = header.getAttribute("data-index");
        toggleAccordion(index);
    });

    /* Default Load */
    renderAccordion(singleData);
}

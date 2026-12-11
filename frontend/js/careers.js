const API_URL = "http://localhost:5000/api/careers";

const careerContainer =
    document.getElementById("careerContainer");


async function loadCareers() {

    try {

        const response = await fetch(API_URL);

        const data = await response.json();

        if (!data.success) {

            careerContainer.innerHTML =
                "<p>Unable to load careers.</p>";

            return;
        }


        careerContainer.innerHTML = "";


        data.careers.forEach(career => {

            const card = document.createElement("div");

            card.className = "career-option";


            card.innerHTML = `

                <h2>${career.name}</h2>

                <p>
                    ${career.description}
                </p>

                <button
                    onclick="selectCareer(${career.id})">

                    Explore Career

                </button>

            `;


            careerContainer.appendChild(card);

        });

    }

    catch (error) {

        console.error(error);

        careerContainer.innerHTML = `
            <p>
                Could not connect to CareerPilot AI server.
            </p>
        `;

    }

}


function selectCareer(id) {

    localStorage.setItem(
        "selectedCareerId",
        id
    );

    window.location.href =
        "career-details.html";

}


loadCareers();
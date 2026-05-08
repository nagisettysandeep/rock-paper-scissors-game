// Select elements
const userResult = document.querySelector(".user_result img");
const cpuResult = document.querySelector(".cpu_result img");
const resultText = document.querySelector(".result");
const optionImages = document.querySelectorAll(".option_images span");

// Loop through all options (rock, paper, scissors)
optionImages.forEach((option, index) => {

    option.addEventListener("click", () => {

        // Change user image
        userResult.src = option.querySelector("img").src;

        // Generate random number (0, 1, 2)
        let randomNumber = Math.floor(Math.random() * 3);

        // Array of images
        let cpuImages = ["/rock.png", "/paper.png", "/scissor.png"];

        // Set CPU image
        cpuResult.src = cpuImages[randomNumber];

        // Convert index to choice name
        let userChoice = index;     // 0 = rock, 1 = paper, 2 = scissors
        let cpuChoice = randomNumber;

        // Game Logic
        if (userChoice === cpuChoice) {
            resultText.textContent = "It's a Draw!";
        } 
        else if (
            (userChoice === 0 && cpuChoice === 2) ||  // Rock beats Scissors
            (userChoice === 1 && cpuChoice === 0) ||  // Paper beats Rock
            (userChoice === 2 && cpuChoice === 1)     // Scissors beats Paper
        ) {
            resultText.textContent = "You Win!";
        } 
        else {
            resultText.textContent = "CPU Wins!";
        }

    });

});
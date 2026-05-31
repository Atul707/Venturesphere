const form =
document.getElementById("fundingForm");

const progressFill =
document.getElementById("progressFill");

const inputs =
document.querySelectorAll(
"#fundingForm input, #fundingForm select, #fundingForm textarea"
);

inputs.forEach(input => {

    input.addEventListener("input", updateProgress);

});

function updateProgress(){

    let completed = 0;

    inputs.forEach(input => {

        if(input.value.trim() !== ""){

            completed++;

        }

    });

    const percentage =
        (completed / inputs.length) * 100;

    progressFill.style.width =
        percentage + "%";

}

form.addEventListener("submit", function(e){

    e.preventDefault();

    document.getElementById(
        "successModal"
    ).style.display = "flex";

    form.reset();

    progressFill.style.width = "0%";

});

function closeModal(){

    document.getElementById(
        "successModal"
    ).style.display = "none";

}
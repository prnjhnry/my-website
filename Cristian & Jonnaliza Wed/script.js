
// const envelopeContainer = document.getElementById("envelopeContainer");
// const envelopeScreen = document.getElementById("envelopeScreen");
// const invitation = document.getElementById("invitation");

// const weddingMusic = document.getElementById("weddingMusic");
// const musicButton = document.getElementById("musicButton");

// let isOpened = false;
// let isPlaying = false;


// // OPEN ENVELOPE

// envelopeContainer.addEventListener("click", () => {

//     if (isOpened) return;

//     isOpened = true;

//     envelopeContainer.classList.add("open");

//     // Start music after user interaction
//     weddingMusic.play()
//         .then(() => {
//             isPlaying = true;
//             musicButton.textContent = "♫ Pause Music";
//         })
//         .catch(() => {
//             musicButton.textContent = "♫ Play Music";
//         });

//     // Reveal invitation
//     setTimeout(() => {
//         envelopeScreen.classList.add("hidden");
//         invitation.classList.add("visible");
//     }, 1500);

// });


// // MUSIC PLAY / PAUSE

// musicButton.addEventListener("click", () => {

//     if (isPlaying) {
//         weddingMusic.pause();
//         musicButton.textContent = "♫ Play Music";
//         isPlaying = false;

//     } else {
//         weddingMusic.play()
//             .then(() => {
//                 musicButton.textContent = "♫ Pause Music";
//                 isPlaying = true;
//             })
//             .catch(() => {
//                 musicButton.textContent = "♫ Play Music";
//             });
//     }

// });


// // RSVP FORM (DEMO ONLY)

// const rsvpForm = document.getElementById("rsvpForm");
// const rsvpMessage = document.getElementById("rsvpMessage");

// rsvpForm.addEventListener("submit", (event) => {

//     event.preventDefault();

//     const guestName = document.getElementById("guestName").value;
//     const attendance = document.getElementById("attendance").value;

//     rsvpMessage.textContent =
//         `Thank you, ${guestName}! Your response: ${attendance}.`;

//     rsvpForm.reset();

// });


const envelopeContainer = document.getElementById("envelopeContainer");
const envelopeScreen = document.getElementById("envelopeScreen");
const invitation = document.getElementById("invitation");

const weddingMusic = document.getElementById("weddingMusic");
const weddingVideo = document.getElementById("weddingVideo");

let isOpened = false;
let musicWasPlaying = false;


// OPEN ENVELOPE AND PLAY MUSIC

envelopeContainer.addEventListener("click", async () => {

    if (isOpened) return;

    isOpened = true;

    envelopeContainer.classList.add("open");

    weddingMusic.volume = 0.5;

    try {
        await weddingMusic.play();
    } catch (error) {
        console.log("Music could not autoplay:", error);
    }

    setTimeout(() => {
        envelopeScreen.classList.add("hidden");
        invitation.classList.add("visible");
    }, 1500);

});


// PAUSE MUSIC WHEN VIDEO PLAYS

if (weddingVideo && weddingMusic) {

    weddingVideo.addEventListener("play", () => {

        musicWasPlaying = !weddingMusic.paused;

        weddingMusic.pause();

    });

    weddingVideo.addEventListener("pause", () => {

        if (musicWasPlaying && !weddingVideo.ended) {
            musicWasPlaying = false;
            weddingMusic.play().catch(error => {
                console.log("Music playback requires user interaction.");
            });
        }

    });

    weddingVideo.addEventListener("ended", () => {

        if (musicWasPlaying) {
            musicWasPlaying = false;

            weddingMusic.play().catch(error => {
                console.log("Music playback requires user interaction.");
            });
        }

    });

}


// RSVP FORM

const rsvpForm = document.getElementById("rsvpForm");
const rsvpMessage = document.getElementById("rsvpMessage");

rsvpForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const guestName = document.getElementById("guestName").value;
    const attendance = document.getElementById("attendance").value;

    rsvpMessage.textContent =
        `Thank you, ${guestName}! Your response: ${attendance}.`;

    rsvpForm.reset();

});

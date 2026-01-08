
/* =============== Section-1 *** Image slider ============== */
// tab/desktop modal
const viewMoreImagesButton = document.getElementById("view-more-image-btn");

viewMoreImagesButton.addEventListener("click", function () {
    document.getElementById("gallery-modal-container").style.display = "block";
    document.body.style.overflow = "hidden";
})

const closeGalleryModal = () => {
    document.getElementById("gallery-modal-container").style.display = "none";
    document.body.style.overflow = "auto";
}

document.getElementById("gallery-modal").addEventListener("click", function (event) {
    event.stopPropagation();
})

document.getElementById("gallery-close-btn").addEventListener("click", function () {
    closeGalleryModal();
})

document.getElementById("gallery-modal-container").addEventListener("click", function () {
    closeGalleryModal()
})

// mobile slider
let countSlideNumber = 0;

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

const moveDot = () => {
    dots.forEach((dot) => {
        if (countSlideNumber > 1 && countSlideNumber < 10) {
            dot.style.transform = `translateX(-${20 * (countSlideNumber - 2)}px)`;
        }
    })
}

slides.forEach((slide, indx) => {
    slide.style.left = `${100 * indx}%`;
})

const slideImage = () => {
    slides.forEach((slide) => {
        slide.style.transform = `translateX(-${100 * countSlideNumber}%)`;
    })
}

const activeDot = () => {
    const dots = document.querySelectorAll(".dot");
    dots.forEach((dot, indx) => {
        if (indx === countSlideNumber) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }
    })
}

document.getElementById("prev-btn").addEventListener("click", function () {
    if (countSlideNumber === 0) {
        countSlideNumber = 11;
        dots.forEach((dot) => {
            dot.style.transform = `translateX(-140px)`;
        })
    } else {
        countSlideNumber--;
    }
    slideImage();
    activeDot();
    moveDot();
});

document.getElementById("next-btn").addEventListener("click", function () {
    if (countSlideNumber === 11) {
        countSlideNumber = 0;
        dots.forEach((dot) => {
            dot.style.transform = `translateX(0px)`;
        })
    } else {
        countSlideNumber++;
    }

    slideImage();
    activeDot();
    moveDot();
});

/* =============== Section-2 *** Show more text ============== */
const collapseText = document.getElementById("collapse-text");
const showMoreLessButton = document.getElementById("show-more-less-btn");
let isCollapse = false;

showMoreLessButton.addEventListener("click", function () {
    if (isCollapse) {
        collapseText.innerHTML = `Welcome to Shoreline Towers 1021, a stunning Destin vacation rental that blends coastal charm with modern comfort right on Florida’s Emerald Coast. This 3-bedroom, 2-bath gulf-front condo sits just steps from the sand, offering guests the kind of relaxing, effortless stay that makes Destin famous.`;

        showMoreLessButton.innerText = "SHOW MORE";
    } else {
        collapseText.innerHTML = `Welcome to Shoreline Towers 1021, a stunning Destin vacation rental that blends coastal charm with modern comfort right on Florida’s Emerald Coast. This 3-bedroom, 2-bath gulf-front condo sits just steps from the sand, offering guests the kind of relaxing, effortless stay that makes Destin famous. </br> </br> It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).`;

        showMoreLessButton.innerText = "SHOW LESS";
    }
    isCollapse = !isCollapse;
})


/* =============== Section-3 *** Pricing calculations ============== */

// check in check out logic
const getYYYYmmDD = (dateString) => {
    const date = new Date(dateString);

    const yyyy = date.getFullYear();
    const mm = date.getMonth();
    const dd = date.getDate();

    return { yyyy, mm, dd };
}

const showFormatDate = (dateString) => {
    const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

    let { yyyy, mm, dd } = getYYYYmmDD(dateString);
    mm = months[mm];
    dd = String(dd).padStart(2, "0");

    return `${dd} ${mm} ${yyyy}`;
}

const formatDate = (dateString) => {
    let { yyyy, mm, dd } = getYYYYmmDD(dateString);

    mm = String(mm + 1).padStart(2, "0");
    dd = String(dd).padStart(2, "0");

    return `${yyyy}-${mm}-${dd}`;
}

// variables
const checkInDateText = document.getElementById("check-in-date-text");
const checkOutDateText = document.getElementById("check-out-date-text");

const checkInDate = document.getElementById("checkin");
const checkOutDate = document.getElementById("checkout");

const totalPrice = document.getElementById("total-price");
let selectedCheckInDate, selectedCheckOutDate;

// set min check in and check out date
const today = new Date();
checkInDateText.innerText = "Select Date";
checkInDate.min = formatDate(today);

today.setDate(today.getDate() + 1);
checkInDateText.innerText = "Select Date";
checkOutDate.min = formatDate(today);

// open date picker 
const openDatePicker = (id) => {
    document.getElementById(id).showPicker();
}

// show total price in text box
const showTotalPrice = () => {
    const start = new Date(selectedCheckInDate);
    const end = new Date(selectedCheckOutDate);
    const numberOfDays = (end - start) / (1000 * 3600 * 24);
    totalPrice.innerText = `$${2026 * numberOfDays}`;
}

// check in date event listener 
checkInDate.addEventListener("change", function () {
    selectedCheckInDate = this.value;
    selectedCheckInDate = selectedCheckInDate;
    checkInDateText.innerText = showFormatDate(selectedCheckInDate);

    const minCheckOutDate = new Date(selectedCheckInDate);
    minCheckOutDate.setDate(minCheckOutDate.getDate() + 1);
    checkOutDate.min = formatDate(minCheckOutDate);

    if (selectedCheckInDate && selectedCheckOutDate) {
        showTotalPrice();
    }
})

// check out date event listener
checkOutDate.addEventListener("change", function () {
    selectedCheckOutDate = this.value;
    selectedCheckOutDate = selectedCheckOutDate;
    checkOutDateText.innerText = showFormatDate(selectedCheckOutDate);

    const maxCheckInDate = new Date(selectedCheckOutDate);
    maxCheckInDate.setDate(maxCheckInDate.getDate() - 1);
    checkInDate.max = formatDate(maxCheckInDate);

    if (selectedCheckInDate && selectedCheckOutDate) {
        showTotalPrice();
    }
})

// guest modal logic
let counter = {
    guestCount: 1,
    infantCount: 0,
    petCount: 0
};


const guestInputBox = document.getElementById("guest-input-box");
const guestTextArea = document.getElementById("guest-text-area");

const generateGuestText = () => {
    let text = "";
    if (counter.guestCount === 1) {
        text += `1 Guest`;
    } else {
        text += `${counter.guestCount} Guests`;
    }

    if (counter.infantCount === 1) {
        text += `, 1 Infant`;
    } else if (counter.infantCount > 1) {
        text += `, ${counter.infantCount} Infants`;
    }

    if (counter.petCount === 1) {
        text += `, 1 Pet`;
    } else if (counter.petCount > 1) {
        text += `, ${counter.petCount} Pets`
    }

    guestTextArea.innerText = text;
}

const closeGuestModal = () => {
    document.getElementById("guest-modal-container").style.display = "none";
    document.body.style.overflow = "auto";

    // call generate guest text after close modal
    generateGuestText();
}

guestInputBox.addEventListener("click", function () {
    document.getElementById("guest-modal-container").style.display = "block";
    document.body.style.overflow = "hidden";
})

document.getElementById("guest-modal").addEventListener("click", function (event) {
    event.stopPropagation();
})

document.getElementById("guest-close-btn").addEventListener("click", function () {
    closeGuestModal();
})

document.getElementById("guest-modal-container").addEventListener("click", function () {
    closeGuestModal()
})

// guest modal variables
const guestIncreseBtn = document.getElementById("guest-increase-btn");
const guestDecreaseBtn = document.getElementById("guest-decrease-btn");
const guestCountText = document.getElementById("guest-count");

const infantIncreseBtn = document.getElementById("infant-increase-btn");
const infantDecreaseBtn = document.getElementById("infant-decrease-btn");
const infantCountText = document.getElementById("infant-count");

const petIncreseBtn = document.getElementById("pet-increase-btn");
const petDecreaseBtn = document.getElementById("pet-decrease-btn");
const petCountText = document.getElementById("pet-count");

// modal button increase decrease logic
const displayCounter = (counterKey, value, displayId) => {
    counter[counterKey] += value;
    displayId.innerText = counter[counterKey];
}

guestIncreseBtn.addEventListener("click", function () {
    displayCounter("guestCount", 1, guestCountText);
})

guestDecreaseBtn.addEventListener("click", function () {
    if (counter.guestCount == 1) return;
    displayCounter("guestCount", -1, guestCountText);
})

infantIncreseBtn.addEventListener("click", function () {
    displayCounter("infantCount", 1, infantCountText);
})

infantDecreaseBtn.addEventListener("click", function () {
    if (counter.infantCount == 0) return;
    displayCounter("infantCount", -1, infantCountText);
})

petIncreseBtn.addEventListener("click", function () {
    displayCounter("petCount", 1, petCountText);
})

petDecreaseBtn.addEventListener("click", function () {
    if (counter.petCount == 0) return;
    displayCounter("petCount", -1, petCountText);
})


/* =============== Section-4 *** Add favourite rentals ============== */
const heartIcons = [];
const getHeartIcons = () => {
    for (let i = 0; i < 10; i++) {
        heartIcons.push(document.getElementById(`heart-icon-${i}`));
    }
};
getHeartIcons();

// get all favorite local storage items
const getFavouriteItems = () => {
    return JSON.parse(localStorage.getItem("favouriteItems")) ?? [];
}

// remove item from local storage
const setFavouriteItems = (items) => {
    localStorage.setItem("favouriteItems", JSON.stringify(items));
}

let favouriteItems = getFavouriteItems();
// set or unset from local storage
const saveFavouriteItem = (item) => {
    if (favouriteItems.includes(item)) {
        favouriteItems = favouriteItems.filter((fav) => fav !== item);
    } else {
        favouriteItems.push(item);
    }

    setFavouriteItems(favouriteItems);
}

// display favourite and others items with proper icon
const displayFavourites = () => {
    heartIcons.forEach((heartIcon, indx) => {
        if (favouriteItems.includes(`heart-icon-${indx}`)) {
            heartIcon.src = "./assets/heart-red.png";
        } else {
            heartIcon.src = "./assets/heart.png";
        }
    })
}
displayFavourites();

// click event listener add
heartIcons.forEach((heartIcon, indx) => {
    heartIcon.addEventListener("click", () => {
        saveFavouriteItem(`heart-icon-${indx}`);
        displayFavourites();
    })
});




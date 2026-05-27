import { api } from './api.js';
import { render } from './render.js';


export const listeners = {
    init() {
        this.submitListener();
        this.clearListener();
    },

    submitListener() {
        const submitBtn = document.querySelector("#submit-btn");
        submitBtn.addEventListener("click",async (event) => {
            event.preventDefault();
            const location = document.querySelector("#location");
            const startDate = document.querySelector("#date-start");
            const endDate = document.querySelector("#date-end");

            if (location.value === '') {
                location.setCustomValidity('Please enter a location');
                location.reportValidity();
            } else {
                location.setCustomValidity('');
                const data = await api.processLink(location.value);
                render.renderContent(data);
            }

        });
    },

    clearListener() {
        const clearBtn = document.querySelector("#clear-btn");
        const location = document.querySelector("#location");
        const startDate = document.querySelector("#date-start");
        const endDate = document.querySelector("#date-end");

        clearBtn.addEventListener("click", (event) => {
            location.value = '';
            startDate.value = '';
            endDate.value = '';
            event.preventDefault();
        })




    }
}
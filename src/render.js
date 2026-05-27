

export const render = {
    renderContent(data) {
        const locationTitle = document.getElementById('location-title');
        const temperature = document.getElementById('temperature');
        const days = document.getElementById('days');

        console.log(data);
        locationTitle.textContent = data.address;
        temperature.textContent = `Current temp: ${data.currentConditions.temp}`;

        const forecast = document.createElement('div');
        forecast.classList.add('forecast-div');
        data.days.forEach(d => {
            let day = document.createElement('div');
            day.className = 'day-div';

            let temp = document.createElement('p');
            let date = document.createElement('p');

            date.textContent = d.datetime;
            temp.textContent = d.temp;

            day.appendChild(date);
            day.appendChild(temp);
            forecast.appendChild(day);
        });

        days.appendChild(forecast);
    }
}
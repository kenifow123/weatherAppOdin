const key = "BQK5CCWZ86A8A359D9WM36JZX";
const base = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";
const location = 'losangeles';

export const api = {
    async processLink(location) {
        const response = await fetch(base + location + '/' + '?key=' + key);
        return await response.json();
    }
}
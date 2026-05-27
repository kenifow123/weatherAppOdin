import './styles.css';
import { api } from './api.js';
import {listeners} from "./mainListeners";

const key = "BQK5CCWZ86A8A359D9WM36JZX";
const base = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";
const location = 'losangeles';

listeners.init();
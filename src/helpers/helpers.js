import { buttonClickKey, cancelKey, confirmedCreationKey, deleteEntryKey, errorKey, eventNotificationKey, selectKey, swipeKey,taskNotificationKey, timerNotificationKey } from "../constants";

import buttonClick from "./../music/buttonClick.mp3";
import confirmedCreation from "./../music/confirmedCreation.mp3";
import eventNotification from "./../music/eventNotification.mp3";
import swipe from "./../music/swipe.mp3";
import deleteEntry from "./../music/delete.mp3";
import taskNotification from "./../music/taskNotification.mp3";
import select from "./../music/select.mp3";
import cancel from "./../music/cancel.mp3";
import error from "./../music/error.mp3";
import timerNotification from "./../music/timerNotification.mp3";



export const helpers_Player_UIIndicatorSounds = (parameter_Key_SoundToPlay) => {

    const bound_Sequence_SoundDictionary = {

        [buttonClickKey] : {"audio": buttonClick, "volume": 0.5},
        [confirmedCreationKey] : {"audio": confirmedCreation, "volume": 0.5},
        [deleteEntryKey] : {"audio": deleteEntry, "volume": 0.25},
        [eventNotificationKey] : {"audio": eventNotification, "volume": 0.5},
        [swipeKey] : {"audio": swipe, "volume": 0.75},
        [taskNotificationKey] : {"audio": taskNotification, "volume": 0.75},
        [selectKey] : {"audio": select, "volume": 0.5},
        [cancelKey] : {"audio": cancel, "volume": 0.75},
        [errorKey] : {"audio": error, "volume": 0.25},
        [timerNotificationKey] : {"audio": timerNotification, "volume": 0.25}

    };

    const bound_Audio_SoundDictionaryEntry = new Audio(bound_Sequence_SoundDictionary[parameter_Key_SoundToPlay]["audio"]);
    bound_Audio_SoundDictionaryEntry.volume = bound_Sequence_SoundDictionary[parameter_Key_SoundToPlay]["volume"];
    bound_Audio_SoundDictionaryEntry.play();

}



export const refreshHolidays = (year) => {

    return {

        "New Year's Day": new Date(year, 0, 1).getTime(),
        "Groundhog Day": new Date(year, 1, 2).getTime(),
        "Valentine's Day": new Date(year, 1, 14).getTime(),
        "St. Patrick's Day": new Date(year, 2, 17).getTime(),
        "April Fools' Day": new Date(year, 3, 1).getTime(),
        "Earth Day": new Date(year, 3, 22).getTime(),
        "Cinco de Mayo": new Date(year, 4, 5).getTime(),
        "Flag Day": new Date(year, 5, 14).getTime(),
        "Juneteenth": new Date(year, 5, 19).getTime(),
        "Independence Day": new Date(year, 6, 4).getTime(),
        "Patriot Day": new Date(year, 8, 11).getTime(),
        "Halloween": new Date(year, 9, 31).getTime(),
        "Veterans Day": new Date(year, 10, 11).getTime(),
        "Christmas Eve": new Date(year, 11, 24).getTime(),
        "Christmas Day": new Date(year, 11, 25).getTime(),
        "Kwanzaa": new Date(year, 11, 26).getTime(),
        "New Year's Eve": new Date(year, 11, 31).getTime(),
        "Martin Luther King Jr. Day": getHolidayDate(year, 0, "Monday", 3),
        "Presidents' Day": getHolidayDate(year, 1, "Monday", 3),
        "Mother's Day": getHolidayDate(year, 4, "Sunday", 2),
        "Memorial Day": getHolidayDate(year, 4, "Monday", -1),
        "Father's Day": getHolidayDate(year, 5, "Sunday", 3),
        "Labor Day": getHolidayDate(year, 8, "Monday", 1),
        "Columbus Day": getHolidayDate(year, 9, "Monday", 2),
        "Thanksgiving": getHolidayDate(year, 10, "Thursday", 4),
        "Black Friday": getHolidayDate(year, 10, "Friday", 4),
        "Indigenous Peoples' Day": getHolidayDate(year, 9, "Monday", 2),
        "Election Day": getHolidayDate(year, 10, "Monday", 1) + 86400000,
        "Easter Sunday": getEasterDate(year),

    };

}


const getHolidayDate = (year, month, dayFalls, repeat) => {

    const dayMapping = {

        "Sunday": 0,
        "Monday": 1,  
        "Tuesday": 2,  
        "Wednesday": 3,
        "Thursday": 4,
        "Friday": 5,
        "Saturday": 6

    }

    if (repeat === -1) {

        const lastDay = new Date(year, month + 1, 0);
        const daysBack = (lastDay.getDay() - dayMapping[dayFalls] + 7) % 7;

        return new Date(year, month + 1, - daysBack);

    } else {

        const dayOfWeek = (new Date(year, month, 1)).getDay();
        const daysToFirstDay = (((dayMapping[dayFalls] - dayOfWeek) % 7) + 7) % 7;
        const holidayDate = 1 + daysToFirstDay + 7 * (repeat - 1);

        return new Date(year, month, holidayDate).getTime();

    }

}


const getEasterDate = (year) => {

    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);

    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;

    return new Date(year, month - 1, day).getTime();

}
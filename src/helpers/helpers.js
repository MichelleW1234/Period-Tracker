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
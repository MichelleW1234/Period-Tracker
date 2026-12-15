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

        [buttonClickKey] : buttonClick,
        [confirmedCreationKey] : confirmedCreation,
        [deleteEntryKey] : deleteEntry,
        [eventNotificationKey] : eventNotification,
        [swipeKey] : swipe,
        [taskNotificationKey] : taskNotification,
        [selectKey] : select,
        [cancelKey] : cancel,
        [errorKey] : error,
        [timerNotificationKey] : timerNotification

    };

    const bound_Audio_SoundDictionaryEntry = new Audio(bound_Sequence_SoundDictionary[parameter_Key_SoundToPlay]);
    bound_Audio_SoundDictionaryEntry.volume = 0.5;
    bound_Audio_SoundDictionaryEntry.play();

}
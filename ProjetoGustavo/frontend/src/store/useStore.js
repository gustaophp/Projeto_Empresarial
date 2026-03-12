import { create } from 'zustand';
import { Howl } from 'howler';

const successSound = new Howl({
    src: ['https://actions.google.com/sounds/v1/alarms/beep_short.ogg'],
    volume: 0.5,
});

export const useStore = create((set) => ({
    darkMode: false,
    toggleDarkMode: () => set((state) => {
        const isDark = !state.darkMode;
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        return { darkMode: isDark };
    }),
    playSuccessSound: () => {
        successSound.play();
    }
}));

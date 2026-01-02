import { ref, computed } from 'vue';

export function useTimer() {
  const timeRemaining = ref(0); // in seconds
  const isRunning = ref(false);
  const isAlarmRinging = ref(false);
  let intervalId: number | null = null;

  const minutes = computed(() => Math.floor(timeRemaining.value / 60));
  const seconds = computed(() => timeRemaining.value % 60);

  const formattedTime = computed(() => {
    const m = String(minutes.value).padStart(2, '0');
    const s = String(seconds.value).padStart(2, '0');
    return `${m}:${s}`;
  });

  function startTimer(intervalMinutes: number) {
    if (isRunning.value) return;

    timeRemaining.value = intervalMinutes * 60;
    isRunning.value = true;
    isAlarmRinging.value = false;

    intervalId = window.setInterval(() => {
      if (timeRemaining.value > 0) {
        timeRemaining.value--;
      } else {
        triggerAlarm();
      }
    }, 1000);
  }

  function pauseTimer() {
    isRunning.value = false;
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  function resetTimer(intervalMinutes: number) {
    pauseTimer();
    isAlarmRinging.value = false;
    startTimer(intervalMinutes);
  }

  function triggerAlarm() {
    pauseTimer();
    isAlarmRinging.value = true;
  }

  function dismissAlarm() {
    isAlarmRinging.value = false;
  }

  return {
    timeRemaining,
    isRunning,
    isAlarmRinging,
    formattedTime,
    minutes,
    seconds,
    startTimer,
    pauseTimer,
    resetTimer,
    dismissAlarm,
  };
}

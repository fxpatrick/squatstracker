<template>
  <div class="bg-white rounded-lg shadow-md p-8 max-w-md mx-auto">
    <h2 class="text-2xl font-bold text-center mb-6 text-gray-800">10 Squats Timer</h2>

    <div class="text-center mb-8">
      <div class="text-6xl font-mono font-bold text-gray-900 mb-4">
        {{ formattedTime }}
      </div>

      <div class="w-full bg-gray-200 rounded-full h-2.5 mb-4">
        <div
          class="bg-blue-600 h-2.5 rounded-full transition-all duration-1000"
          :style="{ width: `${progressPercentage}%` }"
        ></div>
      </div>
    </div>

    <div v-if="!isRunning && !isAlarmRinging" class="text-center">
      <button
        @click="handleStart"
        class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
      >
        Start Timer
      </button>
    </div>

    <div v-if="isRunning && !isAlarmRinging" class="text-center">
      <button
        @click="handlePause"
        class="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
      >
        Pause
      </button>
    </div>

    <div v-if="isAlarmRinging" class="text-center space-y-4">
      <div class="text-xl font-semibold text-red-600 mb-4 animate-pulse">
        Time to do squats!
      </div>

      <div class="flex items-center justify-center gap-4 mb-4">
        <button
          @click="decrementSquats"
          class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded"
        >
          -
        </button>
        <span class="text-2xl font-bold">{{ currentSquatCount }}</span>
        <button
          @click="incrementSquats"
          class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded"
        >
          +
        </button>
      </div>

      <button
        @click="handleComplete"
        class="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors w-full"
      >
        I finished {{ currentSquatCount }} squats
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useTimer } from '../composables/useTimer';

interface Props {
  intervalMinutes: number;
  defaultSquatCount: number;
  soundEnabled: boolean;
  notificationEnabled: boolean;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  complete: [squatCount: number];
}>();

const {
  timeRemaining,
  isRunning,
  isAlarmRinging,
  formattedTime,
  startTimer,
  pauseTimer,
  resetTimer,
  dismissAlarm,
} = useTimer();

const currentSquatCount = ref(props.defaultSquatCount);
const totalSeconds = ref(props.intervalMinutes * 60);

const progressPercentage = computed(() => {
  if (totalSeconds.value === 0) return 0;
  return (timeRemaining.value / totalSeconds.value) * 100;
});

// Audio for alarm
const alarmAudio = new Audio('/alarm.mp3');

// Fallback beep sound generator
function playBeepSound() {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.frequency.value = 800;
  oscillator.type = 'sine';

  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.5);
}

// Watch for alarm trigger
watch(isAlarmRinging, (newValue) => {
  if (newValue) {
    if (props.soundEnabled) {
      alarmAudio.play().catch(() => {
        // Fallback to beep sound if audio file not found
        playBeepSound();
      });
    }
    if (props.notificationEnabled && 'Notification' in window) {
      if (Notification.permission === 'granted') {
        new Notification('Time for Squats!', {
          body: `Do ${props.defaultSquatCount} squats now!`,
        });
      }
    }
  }
});

// Watch for interval changes
watch(() => props.intervalMinutes, (newInterval) => {
  totalSeconds.value = newInterval * 60;
  if (!isRunning.value && !isAlarmRinging.value) {
    timeRemaining.value = newInterval * 60;
  }
});

// Watch for default squat count changes
watch(() => props.defaultSquatCount, (newCount) => {
  if (isAlarmRinging.value) {
    currentSquatCount.value = newCount;
  }
});

function handleStart() {
  totalSeconds.value = props.intervalMinutes * 60;
  startTimer(props.intervalMinutes);
}

function handlePause() {
  pauseTimer();
}

function handleComplete() {
  emit('complete', currentSquatCount.value);
  dismissAlarm();
  alarmAudio.pause();
  alarmAudio.currentTime = 0;
  currentSquatCount.value = props.defaultSquatCount;
  resetTimer(props.intervalMinutes);
}

function incrementSquats() {
  currentSquatCount.value++;
}

function decrementSquats() {
  if (currentSquatCount.value > 0) {
    currentSquatCount.value--;
  }
}

// Request notification permission on mount
if ('Notification' in window && Notification.permission === 'default') {
  Notification.requestPermission();
}
</script>

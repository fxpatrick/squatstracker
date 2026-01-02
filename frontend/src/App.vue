<template>
  <div class="min-h-screen bg-gray-50 py-8 px-4">
    <div class="max-w-6xl mx-auto">
      <h1 class="text-4xl font-bold text-center mb-8 text-gray-900">10 Squats App</h1>

      <div v-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 max-w-md mx-auto">
        {{ error }}
      </div>

      <Timer
        v-if="settings"
        :interval-minutes="settings.interval_minutes"
        :default-squat-count="settings.squat_count"
        :sound-enabled="settings.sound_enabled"
        :notification-enabled="settings.notification_enabled"
        @complete="handleSquatComplete"
      />

      <Settings
        v-if="settings"
        :settings="settings"
        @save="handleSettingsSave"
      />

      <SquatLog
        :logs="logs"
        :loading="logsLoading"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import Timer from './components/Timer.vue';
import Settings from './components/Settings.vue';
import SquatLog from './components/SquatLog.vue';
import { getSettings, updateSettings, getLogs, createLog } from './api';
import type { Settings as SettingsType, SquatLog as SquatLogType } from './api';

const settings = ref<SettingsType | null>(null);
const logs = ref<SquatLogType[]>([]);
const logsLoading = ref(false);
const error = ref('');

onMounted(async () => {
  await loadSettings();
  await loadLogs();
});

async function loadSettings() {
  try {
    settings.value = await getSettings();
  } catch (err) {
    error.value = 'Failed to load settings. Make sure the backend is running.';
    console.error('Failed to load settings:', err);
  }
}

async function loadLogs() {
  logsLoading.value = true;
  try {
    logs.value = await getLogs();
  } catch (err) {
    console.error('Failed to load logs:', err);
  } finally {
    logsLoading.value = false;
  }
}

async function handleSettingsSave(newSettings: SettingsType) {
  try {
    settings.value = await updateSettings(newSettings);
    error.value = '';
  } catch (err) {
    error.value = 'Failed to save settings';
    console.error('Failed to save settings:', err);
  }
}

async function handleSquatComplete(squatCount: number) {
  try {
    await createLog(squatCount);
    await loadLogs();
    error.value = '';
  } catch (err) {
    error.value = 'Failed to log squats';
    console.error('Failed to create log:', err);
  }
}
</script>

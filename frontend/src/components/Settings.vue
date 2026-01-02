<template>
  <div class="bg-white rounded-lg shadow-md p-6 max-w-md mx-auto mt-8">
    <h2 class="text-xl font-bold mb-4 text-gray-800">Settings</h2>

    <form @submit.prevent="handleSave" class="space-y-4">
      <div>
        <label for="interval" class="block text-sm font-medium text-gray-700 mb-1">
          Interval (minutes)
        </label>
        <input
          id="interval"
          v-model.number="localSettings.interval_minutes"
          type="number"
          min="1"
          max="180"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div>
        <label for="squatCount" class="block text-sm font-medium text-gray-700 mb-1">
          Squat Count
        </label>
        <input
          id="squatCount"
          v-model.number="localSettings.squat_count"
          type="number"
          min="1"
          max="100"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div class="flex items-center">
        <input
          id="soundEnabled"
          v-model="localSettings.sound_enabled"
          type="checkbox"
          class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
        />
        <label for="soundEnabled" class="ml-2 block text-sm text-gray-700">
          Sound Enabled
        </label>
      </div>

      <div class="flex items-center">
        <input
          id="notificationEnabled"
          v-model="localSettings.notification_enabled"
          type="checkbox"
          class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
        />
        <label for="notificationEnabled" class="ml-2 block text-sm text-gray-700">
          Notifications Enabled
        </label>
      </div>

      <button
        type="submit"
        :disabled="isSaving"
        class="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
      >
        {{ isSaving ? 'Saving...' : 'Save Settings' }}
      </button>

      <div v-if="saveMessage" class="text-sm text-center" :class="saveMessageClass">
        {{ saveMessage }}
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import type { Settings } from '../api';

interface Props {
  settings: Settings;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  save: [settings: Settings];
}>();

const localSettings = ref<Settings>({ ...props.settings });
const isSaving = ref(false);
const saveMessage = ref('');
const saveMessageClass = ref('');

watch(() => props.settings, (newSettings) => {
  localSettings.value = { ...newSettings };
}, { deep: true });

async function handleSave() {
  isSaving.value = true;
  saveMessage.value = '';

  try {
    emit('save', localSettings.value);
    saveMessage.value = 'Settings saved successfully!';
    saveMessageClass.value = 'text-green-600';
  } catch (error) {
    saveMessage.value = 'Failed to save settings';
    saveMessageClass.value = 'text-red-600';
  } finally {
    isSaving.value = false;
    setTimeout(() => {
      saveMessage.value = '';
    }, 3000);
  }
}
</script>

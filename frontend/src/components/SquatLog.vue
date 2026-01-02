<template>
  <div class="bg-white rounded-lg shadow-md p-6 max-w-4xl mx-auto mt-8">
    <h2 class="text-xl font-bold mb-4 text-gray-800">Squat History</h2>

    <div v-if="loading" class="text-center py-8 text-gray-600">
      Loading logs...
    </div>

    <div v-else-if="logs.length === 0" class="text-center py-8 text-gray-500">
      No squat logs yet. Complete your first session!
    </div>

    <div v-else class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Date & Time
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Squats Completed
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="log in logs" :key="log.id" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ formatDate(log.completed_at) }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ log.squat_count }}
            </td>
          </tr>
        </tbody>
      </table>

      <div class="mt-4 text-sm text-gray-600">
        Total sessions: {{ logs.length }} | Total squats: {{ totalSquats }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { SquatLog } from '../api';

interface Props {
  logs: SquatLog[];
  loading?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
});

const totalSquats = computed(() => {
  return props.logs.reduce((sum, log) => sum + log.squat_count, 0);
});

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
</script>

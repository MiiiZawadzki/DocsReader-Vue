<script setup>
import { DocumentCheckIcon, UserPlusIcon, CalendarDaysIcon} from '@heroicons/vue/24/outline';
</script>

<template>
	<div class="border border-neutral-300 rounded-xl bg-neutral-200 p-5 h-fit">
		<!-- card header -->
		<div class="flex flex-col xl:flex-row justify-between">
			<h3 class="text-2xl">Document title</h3>
			<div class="flex flex-row items-center">
				<DocumentCheckIcon class="h-6 me-2" />
				<div class="p-1">
					<p>Read</p>
					<small class="text-xs">HH:mm | YYYY-MM-DD</small>
				</div>
			</div>
		</div>

		<!-- tags -->
		<div class="flex flex-row mb-2 gap-2">
			<small class="me-2 flex flex-row justify-start items-center">
				<UserPlusIcon class="h-4 me-1" />
				Username
			</small>
			<small class="me-2 flex flex-row justify-start items-center">
				<CalendarDaysIcon class="h-4 me-1" />
				Username
			</small>
		</div>

		<!-- description -->
		<div>
			Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt eligendi aperiam, obcaecati nemo
			praesentium sed voluptatibus odio, distinctio voluptates omnis dolores illum accusantium sequi doloremque,
			qui suscipit placeat corporis itaque.
		</div>

		<!-- footer -->
		<div>
			<button class="border bg-neutral-300 hover:bg-neutral-400 rounded py-1 px-3 mt-2">
				&rarr;
				Go to document
			</button>
		</div>
	</div>
</template>

<template>
	<div class="locale-changer flex m-3 h-fit">
		<select v-model="$i18n.locale" class="p-2 min-w-full rounded-md border">
			<option v-for="locale in $i18n.availableLocales" :key="`locale-${locale}`" :value="locale">{{ locale }}
			</option>
		</select>
	</div>
</template>
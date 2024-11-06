<template>
	<div class="locale-changer flex border rounded m-3 h-fit">
		<select v-model="$i18n.locale" class="p-2">
			<option v-for="locale in $i18n.availableLocales" :key="`locale-${locale}`" :value="locale">{{ locale }}
			</option>
		</select>
	</div>
</template>
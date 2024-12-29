import { useAuthStore } from '@/stores/auth.store';

export default {
    install(app) {
        app.directive('can', {
            mounted(el, binding) {
                const userStore = useAuthStore();
                if (!userStore.user) {
                    el.style.display = 'none';
                }
                else if (userStore.user.permissions && !userStore.user.permissions.includes(binding.value)) {
                    el.style.display = 'none';
                }
            },
        });
    },
};
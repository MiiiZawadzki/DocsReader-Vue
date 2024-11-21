import { defineStore } from 'pinia';
import router from '@/router';

export const useAuthStore = defineStore({
    id: 'auth',
    state: () => ({
        user: {
            'name': '',
            'email': '',
            'permissions': [] 
        },
        isAuthenticated: null
    }),
    actions: {
        async login(credentials) {
            this.isAuthenticated = true;
            this.user = {
                'name': 'Username',
                'email': 'user@user.com',
                'permissions': ['manage-documents']
            };
            console.log('Login');
            router.push('/home');
        },
        logout() {
            this.user = null;
            this.isAuthenticated = false;
            console.log('Logout');
            router.push('/login');
        }
    }
});

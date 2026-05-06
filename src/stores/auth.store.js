import { defineStore } from 'pinia';
import router from '@/router';
import axios from 'axios';
import { i18n } from '@/utils/i18n';
import { createEcho, destroyEcho } from '@/echo';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: {
            'id': null,
            'name': '',
            'email': '',
            'permissions': []
        },
        isAuthenticated: false,
        flash: '',
        errors: {}
    }),
    actions: {
        async login(credentials) {
            try {
                await axios.get('/sanctum/csrf-cookie');
                const response = await axios.post('/api/login', credentials);

                if (response.data.user) {
                    this.user = response.data.user;
                    this.isAuthenticated = true;
                    createEcho();
                    router.push('/home');
                }

            } catch (error) {
                if (error.hasOwnProperty('response')) {
                    this.errors.value = { message: error.response.data.message };
                } else {
                    this.errors.value = { message: i18n.t("errors.auth") };
                }
            }
        },
        async register(credentials) {
            try {
                await axios.get('/sanctum/csrf-cookie');
                const response = await axios.post('/api/register', credentials);
                this.flash = response.data.message;

                router.push('/login');
            } catch (error) {
                if (error.hasOwnProperty('response')) {
                    this.errors.value = { message: error.response.data.message };
                } else {
                    this.errors.value = { message: i18n.t("errors.auth") };
                }
            }
        },
        async user() {
            try {
                const response = await axios.get('/api/user');
                this.user = response.data;
                this.isAuthenticated = true;
            } catch (error) {
                this.user = null;
                this.isAuthenticated = false;
            }
        },
        async logout() {
            const response = await axios.post('/api/logout');
            destroyEcho();
            this.user = null;
            this.isAuthenticated = false;
            this.flash = response.data.message;

            router.push('/login');
        },
        clearErrors() {
            this.errors = {};
        }
    }
});

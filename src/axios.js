import axios from "axios"
import router from './router'
import store from './store'

// Базовый URL БЕЗ слэша в конце
axios.defaults.baseURL = "http://localhost:8000"

// Перехватчик запросов - добавляет токен в ВСЕ запросы
axios.interceptors.request.use(
    config => {
        const token = localStorage.getItem("token")
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    error => Promise.reject(error)
)

// Перехватчик ответов - обрабатывает ошибки
axios.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 401) {
            localStorage.removeItem("token")
            store.dispatch("logout")
            router.push("/login")
        }
        return Promise.reject(error)
    }
)

export default axios

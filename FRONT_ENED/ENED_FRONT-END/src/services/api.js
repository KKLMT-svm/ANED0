import axios from "axios";

const API_URL = "http://192.168.1.8:8000/api";

const api = axios.create({
    baseURL: API_URL,
    withCredentials: true,
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export const authService = {
  register: async (userData) => {
    const response = await api.post('/user/createNewUser', userData);

    // backend já seta cookie automaticamente
    localStorage.setItem('user', JSON.stringify(response.data.user));

    return response.data;
  },

  login: async (userData) => {
    const response = await api.post('/user/login', {
      email: userData.get("email"),
      password: userData.get("password")
    });

    localStorage.setItem('user', JSON.stringify(response.data.user));

    return response.data;
  },

  editUser: async (userData) => {
    const response = await api.post('/user/editUser', userData);

    localStorage.setItem('user', JSON.stringify(response.data.user));

    return response.data;
  },

  editUserWp: async (userData) => {
    const response = await api.post('/user/editUserWP', userData);

    document.cookie = `token=${response.data.token}; path=/; max-age=86400; Secure; SameSite=Strict`;
    localStorage.setItem('user', JSON.stringify(response.data.user));
    
    return response.data;
  },

  logout: async () => {
    await api.post('/user/logout'); // rota correta

    localStorage.removeItem('user');

    return true;
  },


  deleteUser: async () => {
    try{
    const response = await api.delete('/user/deleteUser');

    // limpa dados locais
    localStorage.removeItem('user');

    return response.data;}catch(err){
      console.log(err)
    }

},

getUserlevel: async () => {  // Make it async
  try {
    const response = await api.get('/user/getUserlevel');  // Add await
    return response;
  } catch(err) {
    console.log(err);
    throw err; // Re-throw to let the caller handle it
  }
},

createCourse: async (courseData) => {
  try {
    const response = await api.post('/course', courseData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });

    return response.data;
  } catch (err) {
    console.log(err);
    throw err;
  }
},

deleteCourse: async (courseId) => {
  try {
    const response = await api.delete(`/course/${courseId}`);
    return response.data;
  } catch (err) {
    console.log(err);
    throw err;
  }
},



};

export default api;

// The dashboard also works in memory when the browser blocks storage.
const session = {
    read() {
        try {
            const user = JSON.parse(localStorage.getItem('infinet_user'));
            const token = localStorage.getItem('infinet_token');
            if (user?.username && token && token !== 'local_jwt_demo') return { user, token };
        } catch { /* Missing or malformed cache */ }
        return { user: null, token: null };
    },
    save(user, token) {
        try {
            localStorage.setItem('infinet_token', token);
            localStorage.setItem('infinet_user', JSON.stringify(user));
        } catch { this.clear(); }
    },
    clear() {
        try {
            localStorage.removeItem('infinet_user');
            localStorage.removeItem('infinet_token');
        } catch { /* Private browsing */ }
    },
    headers(username, token) {
        const headers = { Authorization: 'Bearer ' + token };
        // HTTP headers cannot carry arbitrary Unicode. The query also contains the nick.
        if (/^[ -~]+$/.test(username)) headers['X-Username'] = username;
        return headers;
    }
};

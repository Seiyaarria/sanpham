    const roleButtons = document.querySelectorAll('.role-btn');
    roleButtons.forEach(button => {
        button.addEventListener('click', () => {
            roleButtons.forEach(btn=> {
                btn.classList.remove('bg-[#7853f6]', 'shadow-lg',);
                btn.classList.add('hover:bg-gray-800');
            });
            button.classList.add('bg-[#7853f6]', 'shadow-lg');
            button.classList.remove('hover:bg-gray-800');
        });
    });

    function setAuthMethod(method) {
         const tabs = ['password', 'passkey', 'sso'];tabs.forEach(t => {
            const btn = document.getElementById('tab-' + t);
            const content = document.getElementById('content-' + t);
            if (!btn || !content) return;
            if (t === method) {
                btn.className = 'py-1.5 px-space-xs rounded-DEFAULT font-headline-sm text-body-sm bg-primary-container text-on-primary-container shadow-sm transition-all text-center';
                content.classList.remove('hidden');
                content.classList.add('flex');
            } else {
                btn.className = 'py-1.5 px-space-xs rounded-DEFAULT font-headline-sm text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-all text-center';
                content.classList.add('hidden');
                content.classList.remove('flex');
            }
        });
        const submitBtn = document.getElementById('btn-submit');
        if (submitBtn) {
            if (method === 'passkey') {
                submitBtn.querySelector('span').textContent = 'Authenticate with Security Key';
            } else if (method === 'sso') {
                submitBtn.querySelector('span').textContent = 'Initiate Enterprise SSO Handshake';
            } else {
                submitBtn.querySelector('span').textContent = 'Sign In to Terminal';
            }
        }
    }
    
    function togglePasswordVisibility() {
        const input = document.getElementById('trader-password');
        const icon = document.getElementById('eye-icon');
        if (!input || !icon) return;
        if (input.type === 'password') {
            input.type = 'text';
            icon.textContent = 'visibility_off';
        } else {
            input.type = 'password';
            icon.textContent = 'visibility';
        }
    }
    function  simulateHardwareAuth() {
        const triggerBtn = document.getElementById('btn-hardware-trigger');
        if (!triggerBtn) return;
        const originalText = triggerBtn.innerHTML;
        triggerBtn.innerHTML = '<span class="material-symbols-outlined text-[18px] animate-spin">sync</span><span> Polling Security Key...</span>';
        setTimeout(() => {
            triggerBtn.innerHTML ='<span class="material-symbols-outlined text-[18px] text-secondary">check_circle</span><span>Key Verified. Redirecting...</span>';
            setTimeout(() => {
                triggerBtn.innerHTML = originalText;
            }, 2500);
        }, 1500);
    }
function handleLoginSubmit(event) {
    event.preventDefault();

    const email = document.getElementById("trader-id").value.trim();
    const password = document.getElementById("trader-password").value;

    // Tài khoản Admin mặc định
    const admin = {
        email: "admin@cryptoplanet.com",
        password: "admin123",
        role: "admin"
    };

    let user = null;

    // Kiểm tra tài khoản Admin
    if (
        email.toLowerCase() === admin.email &&
        password === admin.password
    ) {
        user = admin;
    } else {
        // Kiểm tra tài khoản Trader / Viewer đã đăng ký
        const users = JSON.parse(
            localStorage.getItem("registeredUsers") || "[]"
        );

        user = users.find(u =>
            u.email.toLowerCase() === email.toLowerCase() &&
            u.password === password
        );
    }

    // Nếu không tìm thấy tài khoản
    if (!user) {
        alert("Email hoặc mật khẩu không chính xác!");
        return;
    }

    // Lưu thông tin người đăng nhập
    sessionStorage.setItem("currentUser", JSON.stringify({
        email: user.email,
        role: user.role
    }));

    // Chuyển đến giao diện theo vai trò
    if (user.role === "admin") {
        window.location.href = "./admin/dashboard.html";
    } else if (user.role === "trader") {
        window.location.href = "./trader/dashboard.html";
    } else if (user.role === "viewer") {
        window.location.href = "./viewer/dashboard.html";
    }
}
// Đăng ký tài khoản Trader / Viewer
function handleRegisterSubmit(event) {
    event.preventDefault();
    const name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim();
    const password = document.getElementById("register-password").value;
    const role = document.getElementById("register-role").value;

    if (!name || !email || !password) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    if (role !== "trader" && role !== "viewer") {
        alert("Vai trò không hợp lệ!");
        return;
    }

    const users = JSON.parse(
        localStorage.getItem("registeredUsers") || "[]"
    );

    // Không cho phép đăng ký email Admin
    if (email.toLowerCase() === "admin@cryptoplanet.com") {
        alert("Email này không được phép đăng ký!");
        return;
    }

    // Kiểm tra email đã tồn tại
    const exists = users.some(user =>
        user.email.toLowerCase() === email.toLowerCase()
    );

    if (exists) {
        alert("Email này đã được đăng ký!");
        return;
    }

    // Tạo tài khoản mới
    const newUser = {
        name: name,
        email: email,
        password: password,
        role: role
    };
    users.push(newUser);
    localStorage.setItem(
        "registeredUsers",
        JSON.stringify(users)
    );
    alert("Đăng ký tài khoản thành công!");
    window.location.href = "./login.html";
}

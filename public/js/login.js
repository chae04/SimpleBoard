const API_URL = "http://localhost:3000";

// 사용자 로그인 정보 전달 함수
const loginUser = (requestData) => {
  fetch(`${API_URL}/api/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestData),
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.message === '로그인 성공') {
        alert('로그인 성공');
        window.location.href = `/home`;
      }
      else {
        alert(data.message);
      }
    })
    .catch((error) => {
      console.error("사용자 로그인 정보 전송 Error: ", error);
      alert("사용자 로그인 정보 전송 중 오류가 발생했습니다.");
    });
};

window.onload = async function () {
  const showPw = document.getElementById('showPw');
  const userIdInput = document.getElementById('userId');
  const passwordInput = document.getElementById('password');

  // 비밀번호 보기/안보기
  showPw.addEventListener('click', () => {
    if (passwordInput.type == "password") passwordInput.type = "text";
    else passwordInput.type = "password";
  })

  // 아이디 최대 길이 제한
  userIdInput.addEventListener("input", function () {
    if (userIdInput.value.length > 20) {
      alert("아이디는 최대 20자까지 입력할 수 있습니다.");
      userIdInput.value = userIdInput.value.slice(0, 20);
    }
  })

  // 비밀번호 최대 길이 제한
  passwordInput.addEventListener("input", function () {
    if (passwordInput.value.length > 20) {
      alert("비밀번호는 최대 20자까지 입력할 수 있습니다.");
      passwordInput.value = passwordInput.value.slice(0, 20);
    }
  })

  // 로그인버튼 클릭
  loginBtn.addEventListener('click', function (e) {
    e.preventDefault();

    const userId = document.getElementById('userId').value;
    const password = document.getElementById('password').value;

    if (!userId) {
      alert('아이디를 입력해주세요');
      return;
    }
    else if (userId.length < 4) {
      alert('아이디는 5글자 이상 입력해주세요.');
      return;
    }

    if (!password) {
      alert('비밀번호를 입력해주세요.');
      return;
    }
    else if (password.length < 4) {
      alert('비밀번호는 5글자 이상 입력해주세요.');
      return;
    }


    const loginData = {
      userId, password
    }

    loginUser(loginData);
  })

  // 회원가입버튼 클릭
  joinBtn.addEventListener('click', function (e) {
    e.preventDefault();

    window.location.href = `/join`;
  })
}
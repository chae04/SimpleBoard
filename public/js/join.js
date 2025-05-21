const API_URL = "http://localhost:3000";

// 사용자 정보 등록 함수
const joinUser = (requestData) => {
  fetch(`${API_URL}/api/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestData),
  })
    .then((response) => response.json())
    .then((data) => {
        if(data.message === '사용자 등록 완료') {
            alert('회원가입 완료');
            window.location.href = `/`;
        }
        else {
            alert(data.message);
        }
    })
    .catch((error) => {
      console.error("사용자 등록 Error: ", error);
      alert("사용자 등록 중 오류가 발생했습니다.");
  });
};

// 아이디 중복 확인
const checkId = async (userId) => {
  return fetch(`${API_URL}/api/join/${userId}`)
    .then((response) => response.json())
    .catch((error) => {
      console.error("사용자 조회 Error: ", error);
      alert("사용자 조회 중 요류가 발생했습니다.");
  });
};

window.onload = async function() {
    let userId, checkedId;
    let check = 0;

    const passwordInput = document.getElementById('password');
    const checkPasswordInput = document.getElementById('checkPassword');
    const pwCheckMessage = document.getElementById('pwCheckMessage');
    let password = document.getElementById('password').value;
    const showPw = document.getElementById('showPw')
    const showPw2 = document.getElementById('showPw2')

    // 비밀번호 재확인
    checkPassword.addEventListener('input', () => {
        if (passwordInput.value == checkPasswordInput.value) {
            pwCheckMessage.innerHTML = '일치';
            pwCheckMessage.style.color = 'green';
        }
        else {
            pwCheckMessage.innerHTML = '불일치';
            pwCheckMessage.style.color = 'red';
        }
    })

    // 비밀번호 보기/안보기
    showPw.addEventListener('click', () => {
        if (passwordInput.type == "password") passwordInput.type = "text";
        else passwordInput.type = "password";
    })

    showPw2.addEventListener('click', () => {
        if (checkPasswordInput.type == "password") checkPasswordInput.type = "text";
        else checkPasswordInput.type = "password";
    })

    // 아이디 중복 확인
    checkIdBtn.addEventListener('click', async function(e) {
        e.preventDefault();

        userId = document.getElementById('userId').value;
        checkedId = document.getElementById('userId').value;

        if (!userId) {
            alert('아이디를 입력해주세요');
            return;
        }
        else if (userId.length < 4) {
            alert('아이디는 5글자 이상 입력해주세요.');
            return;
        }

        const isUser = await checkId(userId);
        console.log('아이디 존재 여부:', isUser.exist);
        if (isUser.exist) {
            alert('이미 존재하는 아이디입니다.');
            check = 0;
            return;
        }
        else {
            alert('가입가능한 아이디입니다.');
            check = 1;
            checkedId = userId;
            return;
        }
    })

    // 회원가입 버튼 클릭
    joinBtn.addEventListener('click', function(e) {
        e.preventDefault();

        userId = document.getElementById('userId').value;
        password = document.getElementById('password').value;
        let name = document.getElementById('name').value;

        // id입력 확인
        if (!userId) {
            alert('아이디를 입력해주세요');
            return;
        }
        else if (userId.length < 4) {
            alert('아이디는 5글자 이상 입력해주세요.');
            return;
        }

        // pw입력 확인
        if (!password) {
            alert('비밀번호를 입력해주세요.');
            return;
        }
        else if (password.length < 4) {
            alert('비밀번호는 5글자 이상 입력해주세요.');
            return;
        }

        // name입력 확인
        if (!name) {
            alert('이름을 입력해주세요.');
            return;
        }
        if (!check || checkedId != userId) {
            alert('아이디 중복확인을 해야합니다.');
            check = 0;
            return;
        }
    
        const joinData = {
            userId, password, name
        }

        joinUser(joinData);
    })

    returnBtn.addEventListener('click', function(e) {
        e.preventDefault(); 
        window.location.href = `/`;
    })

}
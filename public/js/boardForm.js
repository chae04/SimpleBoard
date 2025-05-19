const API_URL = "http://localhost:3000";

//게시물 등록 함수
const postBoard = (requestData) => {
  fetch(`${API_URL}/api/new`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestData),
  })
    .then((response) => {
      if (response.ok) {
        alert('게시물 등록 성공');
          window.location.href = `/home`;
      }
    })
    .catch((error) => {
      console.error("게시물 등록 Error: ", error);
      alert("게시물 등록 중 오류가 발생했습니다.");
  });
};

//게시물 상세 조회 함수
const getBoardDtl = async (postId) => {
  return fetch(`${API_URL}/${postId}`)
    .then((response) => response.json())
    .catch((error) => {
      console.error("게시물 상세 조회 Error: ", error);
      alert("게시물 상세 조회 중 요류가 발생했습니다.");
  });
};

// 사용자 이름 조회 함수
const getUserName = async (userId) => {
  return fetch(`${API_URL}/api/name/${userId}`)
    .then((response) => response.json())
    .then((data) => data[0])
    .catch((error) => {
      console.error("사용자 이름 조회 Error: ", error);
      alert("사용자 이름 조회 중 요류가 발생했습니다.");
  });
};

window.onload = async function() {

  const titleInput = document.getElementById('title');
  const contentInput = document.getElementById('content');
  const nameInput = document.getElementById('name');
  const returnBtn = document.getElementById('returnBtn');
  const regBtn = document.getElementById('regBtn');

  // 현재 로그인된 사용자 이름을 작성자 칸에 출력
  fetch(`${API_URL}/api/user-info`)
    .then(response => response.json())
    .then(data => {
      if (data.isLoggedIn && data.userId) {
        getUserName(data.userID).then(userData => {
          console.log(getUserName(data.userId).name);
          nameInput.innerHTML += userData.name;
        })
        
      }
      else {
        console.log('로그인되지 않은 사용자입니다.');
        nameInput.innerHTML += '로그인필요';
      }
  })

  // 제목 최대 길이 제한
  titleInput.addEventListener("input", function() {
    if (title.value.length > 50) {
        alert("제목은 최대 50자까지 입력할 수 있습니다.");
        title.value = title.value.slice(0, 50);
    }
  });

  // 내용 최대 길이 제한
  contentInput.addEventListener("input", function() {
    if (content.value.length > 2000) {
      alert("내용은 최대 2000자까지 입력할 수 있습니다.");
      content.value = content.value.slice(0, 2000);
    }
  })

  // 등록버튼 클릭
  regBtn.addEventListener('click', function(e) {
    e.preventDefault();

    // 제목, 내용 최소 길이 제한
    if (title.value.length < 1) {
      alert('제목을 입력해주세요.');
      return;
    }
    if (content.value.length < 1) {
      alert('내용을 입력해주세요');
      return;
    }

    const newData = {
        title: document.getElementById('title').value,
        content: document.getElementById('content').value
    }

    postBoard(newData);
  })

  // 돌아가기버튼 클릭
  returnBtn.addEventListener('click', function(e) {
    e.preventDefault();

    window.location.href = `/home`;
  })
}
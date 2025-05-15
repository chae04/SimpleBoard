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
    .then((response) => response.json())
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

window.onload = async function() {

  const titleInput = document.getElementById('title');
  const contentInput = document.getElementById('content');
  const userIdInput = document.getElementById('userId');
  const returnBtn = document.getElementById('returnBtn');
  const regBtn = document.getElementById('regBtn');

  // 현재 로그인된 사용자 아이디를 작성자 칸에 출력
  fetch(`${API_URL}/api/user-info`)
    .then(response => response.json())
    .then(data => {
      if (data.isLoggedIn && data.userId) {
        userIdInput.value = data.userId;
      }
      else {
        console.log('로그인되지 않은 사용자입니다.');
        userIdInput.value='로그인필요';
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
    if (content.value.length > 1500) {
      alert("내용은 최대 1500자까지 입력할 수 있습니다.");
      content.value = content.value.slice(0, 1500);
    }
  })

  // 작성자 최대 길이 제한
  userIdInput.addEventListener("input", function() {
    if (writer.value.length > 10) {
      alert("이름은 최대 10자까지 입력할 수 있습니다.");
      userId.value = writer.value.slice(0, 10);
    }
  })

  // 등록버튼 클릭
  regBtn.addEventListener('click', function(e) {
    e.preventDefault();

    // 제목, 내용 최소 길이 제한
    if (title.value.length < 2) {
      alert('제목은 2자 이상 입력해주세요.');
      return;
    }
    if (content.value.length < 2) {
      alert('내용은 2자 이상 입력해주세요.');
      return;
    }
    if (userId.value.length < 1) {
      alert('이름을 입력해주세요.');
      return;
    }

    const newData = {
        title: document.getElementById('title').value,
        content: document.getElementById('content').value
    }

    postBoard(newData);
    window.location.href = `/home`;
  })

  // 돌아가기버튼 클릭
  returnBtn.addEventListener('click', function(e) {
    e.preventDefault();

    window.location.href = `/home`;
  })
}
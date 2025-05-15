const API_URL = "http://localhost:3000";
const params = new URLSearchParams(window.location.search);
const boardNum = params.get('id');

//게시물 상세 조회 함수
const getBoardDtl = async (postId) => {
  return fetch(`${API_URL}/api/detail/${postId}`)
    .then((response) => response.json())
    .catch((error) => {
      console.error("게시물 상세 조회 Error: ", error);
      alert("게시물 상세 조회 중 요류가 발생했습니다.");
  });
};

//게시물 수정 함수
const updateBoard = (postId, requestData) => {
  fetch(`${API_URL}/api/update/${postId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestData),
  })
    .then((response) => response.json())
    .catch((error) => {
      console.error("게시물 수정 Error: ", error);
      alert("게시물 수정 중 오류가 발생했습니다.");
  });
};

window.onload = async function() {
  const data = await getBoardDtl(boardNum);
  console.log(data);

  const title = document.getElementById('title');
  title.value = data.title;

  const content = document.getElementById('content');
  content.value = data.content;

  // 제목 최대 길이 제한
  title.addEventListener("input", function() {
    if (title.value.length > 50) {
        alert("제목은 최대 50자까지 입력할 수 있습니다.");
        title.value = title.value.slice(0, 50);
    }
  });

  // 내용 최대 길이 제한
  content.addEventListener("input", function() {
    if (content.value.length > 1500) {
      alert("내용은 최대 1500자까지 입력할 수 있습니다.");
      content.value = content.value.slice(0, 1500);
    }
  })

  // 저장버튼 클릭
  saveBtn.addEventListener('click', function(e) {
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

    const updateData = {
        title: document.getElementById('title').value,
        content: document.getElementById('content').value,
        postId: boardNum
    }

    updateBoard(boardNum, updateData);
    window.location.href = `/detail?id=${data.postId}`;
  })

  // 돌아가기버튼 클릭
  returnBtn.addEventListener('click', function(e) {
    e.preventDefault();

    window.location.href = `/detail?id=${data.postId}`;
  })
}
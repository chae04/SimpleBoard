const API_URL = "http://localhost:3000";
const params = new URLSearchParams(window.location.search);
const postNum = params.get('id');

//게시물 상세 조회 함수
const getBoardDtl = async (postId) => {
  return fetch(`${API_URL}/api/detail/${postId}`)
    .then((response) => response.json())
    .catch((error) => {
      console.error("게시물 상세 조회 Error: ", error);
      alert("게시물 상세 조회 중 요류가 발생했습니다.");
  });
};

//게시물 삭제 함수
const deleteBoard = (postId) => {
  fetch(`${API_URL}/api/delete/${postId}`, {
    method: "DELETE",
  })
    .then((response) => response.json())
    .catch((error) => {
      console.error("게시물 삭제 Error: ", error);
      alert("게시물 삭제 중 오류가 발생했습니다.");
  });
};

// 댓글 등록 함수
const regComment = (requestData) => {
  return fetch(`${API_URL}/api/newcomment`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestData),
  })
    .then((response) => response.json())
    .catch((error) => {
      console.error("댓글 등록 Error: ", error);
      alert("댓글 등록 중 오류가 발생했습니다.");
  });
};

//댓글 조회 함수
const getComment = async (postId) => {
  return fetch(`${API_URL}/api/commentlist/${postId}`)
    .then((response) => response.json())
    .catch((error) => {
      console.error("게시물 상세 조회 Error: ", error);
      alert("게시물 상세 조회 중 요류가 발생했습니다.");
  });
};

// 댓글 삭제 함수
const deleteComment = (commentId) => {
  return fetch(`${API_URL}/api/commentdelete/${commentId}`, {
    method: "DELETE",
  })
    .then((response) => response.json())
    .catch((error) => {
      console.error("댓글 삭제 Error: ", error);
      alert("댓글 삭제 중 오류가 발생했습니다.");
  });
};

function handleComment(commentId) {
  if(confirm('댓글을 삭제하시겠습니까?') == true) {
    deleteComment(commentId).then(() => {
      window.location.href = `/detail?id=${postNum}`;
    })
  }
  else return false;
}

// 댓글 수
const commentCnt = async (postId) => {
  return fetch(`${API_URL}/api/countcomment/${postId}`)
    .then((response) => response.json())
    .catch((error) => {
      console.error("댓글 수 조회 Error: ", error);
      alert("댓글 수 조회 중 요류가 발생했습니다.");
  });
};

// 좋아요 등록 함수
const regLike = (requestData) => {
  return fetch(`${API_URL}/api/like`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestData),
  })
    .then((response) => response.json())
    .catch((error) => {
      console.error("좋아요 등록 Error: ", error);
      alert("좋아요 등록 중 오류가 발생했습니다.");
  });
};

// 좋아요 조회 함수
const getLike = async (postId) => {
  return fetch(`${API_URL}/api/like/${postId}`)
    .then((response) => response.json())
    .catch((error) => {
      console.error("좋아요 조회 Error: ", error);
      alert("좋아요 조회 중 요류가 발생했습니다.");
  });
};

// 좋아요 삭제 함수
const deleteLike = (postId) => {
  return fetch(`${API_URL}/api/likedelete/${postId}`, {
    method: "DELETE",
  })
    .then((response) => response.json())
    .catch((error) => {
      console.error("좋아요 삭제 Error: ", error);
      alert("좋아요 삭제 중 오류가 발생했습니다.");
  });
};

// 좋아요 상태 변경
const updateLikeBtn = async() => {
  const isLiked = await getLike(postNum);
  const likeBtn = document.getElementById('likeBtn');

  if (isLiked) {
    await deleteLike(postNum);
    likeBtn.innerHTML = '🤍';
  }
  else {
    await regLike({ postId: postNum});
    likeBtn.innerHTML = '❤️';
  } 

  const likeCount = document.getElementById('likeCount');
  likeCnt(postNum).then(data => {
    likeCount.innerHTML = data.count;
  })

  console.log('좋아요여부:', isLiked);
};

// 좋아요 상태 확인
const likeState = async() => {
  const isLiked = await getLike(postNum);
  const likeBtn = document.getElementById('likeBtn');

  if (isLiked) {
    likeBtn.innerHTML = '❤️';
  }
  else {
    likeBtn.innerHTML = '🤍';
  } 

  const likeCount = document.getElementById('likeCount');
  likeCnt(postNum).then(data => {
    likeCount.innerHTML = data.count;
  })
    
  console.log('좋아요여부:', isLiked);
}

// 좋아요 수
const likeCnt = async (postId) => {
  return fetch(`${API_URL}/api/countlike/${postId}`)
    .then((response) => response.json())
    .catch((error) => {
      console.error("좋아요 수 조회 Error: ", error);
      alert("좋아요 수 조회 중 요류가 발생했습니다.");
  });
};

window.onload = async function() {
  const data = await getBoardDtl(postNum);
  const commentData = await getComment(postNum);
  const commentInput = document.getElementById('commentInput');

  console.log(data);
  await likeState();

  // 게시물 출력
  const title = document.getElementById('title');
  title.innerHTML += data.title;

  const commentCount = document.getElementById('commentCount');
  commentCnt(postNum).then(data => {
    commentCount.innerHTML = data.count;
  })

  const name = document.getElementById('name');
  name.innerHTML += data.name;

  const postedAt = document.getElementById('postedAt');
  postedAt.innerHTML += data.postedAt.substring(0, 10);

  const content = document.getElementById('content');
  content.innerHTML += data.content.replace(/\n/g, '<br/>');

  const comment = document.getElementById('comment');

  // 현재 로그인된 사용자와 게시물 작성자 비교해서 수정/삭제 버튼 숨기기 AND 댓글 작성자가 아니면 삭제 버튼 숨기기
  fetch(`${API_URL}/api/user-info`)
    .then(response => response.json())
    .then(loginData => {
      if (loginData.isLoggedIn && loginData.userId != data.userId) {
        editBtn.style.display = 'none';
        delBtn.style.display = 'none';
      }  
      if (commentData && commentData.length > 0) {
        let commentListHtml = '';
        for(i=0; i < commentData.length; i++) {
          commentListHtml += `
          <div class="comments">
            ${commentData[i].name}: ${commentData[i].content}
            <div class="commentInfo">
              <span style="color: grey; width: 100px;">(${commentData[i].createdAt.substring(0, 10)})</span>
              ${loginData.userId == commentData[i].userId ? `<button class="delComment" onClick="handleComment(${commentData[i].commentId})">삭제</button>` : ''}
            </div>
          </div>`;
        }
        comment.innerHTML += commentListHtml;
      }
      else {
        comment.innerHTML += '<p class="comments">아직 댓글이 없습니다</p>';
      }
    })

  // 댓글 최대 길이 제한
  commentInput.addEventListener("input", function() {
    if (commentInput.value.length > 400) {
      alert("댓글은 최대 400자까지 입력할 수 있습니다.");
      commentInput.value = commentInput.value.slice(0, 400);
    }
  })

  // 좋아요 버튼 클릭
  likeBtn.addEventListener('click', async function(e) {
    e.preventDefault();

    updateLikeBtn();

    likeCnt(postNum).then(data => {
      likeCount.innerHTML = data.count;
    })
  })

  // 수정버튼 클릭
  editBtn.addEventListener('click', function(e) {
    e.preventDefault();

    window.location.href = `/update?id=${data.postId}`;
  })

  // 삭제버튼 클릭
  delBtn.addEventListener('click', function(e) {
    e.preventDefault();

    if (confirm('삭제하시면 댓글과 좋아요 기록도 모두 사라집니다. 삭제하시겠습니까?') == true) {
      deleteBoard(postNum);
      window.location.href = `/home`;
    }
    else {
      return false;
    }
  })

  // 돌아가기버튼 클릭
  returnBtn.addEventListener('click', function(e) {
    e.preventDefault();

    window.location.href = `/home`;
  })

  // 댓글 등록 버튼 클릭
  regBtn.addEventListener('click', function(e) {
    e.preventDefault();

    if (commentInput.value.length < 1) {
      alert('내용은 1자 이상 입력해주세요.');
      return;
    }

    const newData = {
        content: document.getElementById('commentInput').value,
        postId: postNum
    }

    regComment(newData).then(() => {
      window.location.href = `/detail?id=${postNum}`;
    })
  })
}
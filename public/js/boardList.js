const API_URL = "http://localhost:3000";
let curPageNum = 1;
let curPageGroup = 0;
let arr = [];   // 게시물 정보 저장할 배열
let dataLength; // 저장된 데이터 길이
let totalPage;

//게시물 목록 조회 함수
const getBorads = async () => {
    return fetch(`${API_URL}/api/list`)
        .then((response) => response.json())
        .catch((error) => {
        console.error("게시물 조회 Error: ", error);
        alert("게시물 조회 중 오류가 발생했습니다.");
    });
};

// 좋아요 수
const likeCnt = async (postId) => {
  return fetch(`${API_URL}/api/countlike/${postId}`)
    .then((response) => response.json())
    .catch((error) => {
      console.error("좋아요 수 조회 Error: ", error);
      alert("좋아요 수 조회 중 요류가 발생했습니다.");
  });
};

// 댓글 수
const commentCnt = async (postId) => {
  return fetch(`${API_URL}/api/countcomment/${postId}`)
    .then((response) => response.json())
    .catch((error) => {
      console.error("댓글 수 조회 Error: ", error);
      alert("댓글 수 조회 중 요류가 발생했습니다.");
  });
};

// 페이지 바
const renderPageButtons = () => {
    pageNumBar.innerHTML = '';  // 페이지바 리셋

    const startPage = curPageGroup * 5 + 1;
    const endPage = Math.min(startPage + 4, totalPage);

    for (var i = startPage; i <= endPage; i++) {
        pageNumBar.innerHTML += `<button class="pageNum" id="page${i}"onClick="reply_click(${i})">${i}</button>`
    }

    // 현재 페이지 번호 표시
    btnId = document.getElementById('page' + curPageNum);    // 이동 후 페이지 버튼ID
    btnId.classList.add('changeColor'); // 클래스 추가
}      

// 페이지 클릭 동작
function reply_click(clicked_id) {    
    let btnId = document.getElementById('page' + curPageNum); // 이동 전 페이지 버튼ID
    btnId.classList.remove('changeColor');  // 클래스 제거
    
    curPageNum = clicked_id;    // 이동 후 페이지번호 저장

    btnId = document.getElementById('page' + curPageNum);    // 이동 후 페이지 버튼ID
    btnId.classList.add('changeColor'); // 클래스 추가

    showList();
}

// 게시물 목록 출력
function showList() {
    tableBody.innerHTML = '';   // 기존에 출력되어 있던 게시물 리스트 삭제
    const start = (curPageNum - 1) * 10;
    const end = Math.min(start + 10, dataLength);
    for (var i = start; i < end; i++) {  // 한 화면에 게시물 10개만 출력
        if (i >= dataLength) return;    // i가 데이터 길이를 넘어가면 출력끝
        tableBody.innerHTML += arr[i];
    }
}

window.onload = async function() {
    const data = await getBorads();
    console.log(data);
    dataLength = data.length;
    let boardList = '';

    const pageNumBar = document.getElementById('pageNumBar');
    const prePageNum = document.getElementById('prePageNum');
    const nextPageNum = document.getElementById('nextPageNum');
    totalPage = Math.ceil(dataLength / 10);
    let likeData, likeCount;
    let commentData, commentCount;

    for (var i = 0; i < data.length; i++) {
        likeData = await likeCnt(data[i].postId);
        likeCount = likeData.count;

        commentData = await commentCnt(data[i].postId);
        commentCount = commentData.count;

        boardList = ''; // 초기화
        boardList += '<tr>';
        boardList += `<td class="postId">${data[i].postId}</td>`;
        boardList += `<td id="title"><a href="/detail?id=${data[i].postId}">${data[i].title} <span style="color: grey">[ ${commentCount} ]</span> </a></td>`;
        boardList += `<td class="name">${data[i].name}</td>`;
        boardList += `<td class="postedAt">${data[i].postedAt.substring(0, 10)}</td>`;
        boardList += `<td class="likeCnt">${likeCount}</td>`;
        boardList += `</tr>`;
        arr[i] = boardList;     // 배열에 추가
    }

    // 페이지 바 왼쪽으로 이동
    prePageNum.addEventListener('click', () => {
        if (curPageGroup > 0) {
            curPageGroup--;
            curPageNum = curPageGroup * 5 + 5;
            renderPageButtons();
            showList();
        }
    })

    // 페이지 바 오른쪽으로 이동
    nextPageNum.addEventListener('click', () => {
        const groupCnt = Math.ceil(totalPage / 5) - 1;
        if (curPageGroup < groupCnt) {
            curPageGroup++;
            curPageNum = curPageGroup * 5 + 1;
            renderPageButtons();
            showList();
        }
    })

    // 초기 페이지 바 생성
    renderPageButtons();
   
    // 화면에 목록 출력
    showList();

    // 로그아웃
    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn.addEventListener('click', async function() {
        if (confirm('로그아웃 하시겠습니까?') == false) {
            return false
        }
        else {
            fetch(`${API_URL}/api/logout`, {
                method: 'POST',
            })
            .then(response => response.json())
            .then(data => {
                if (data.message == '로그아웃 성공') {
                    alert('로그아웃 되었습니다.');
                    window.location.href = '/';
                }
                else {
                    alert('로그아웃에 실패하였습니다.');
                }
            })
            .catch(error => {
                console.log('로그아웃 에로: ', error);
                alert('로그아웃 중 에러가 발생하였습니다.');
            })
        }
    })
}
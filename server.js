const express = require('express');
const session = require('express-session');
const bcrypt = require('bcrypt');
const port = 3000;
const pool = require('./database'); // 모듈화된 db.js 불러오기
const cors = require('cors');   // 그냥 잠깐 배포해보기..
const app = express();

app.use(cors());

app.use(express.static(__dirname + '/public'));
app.use(express.json());
app.use(session({
    secret: 'my-secret-key-1930492349',
    resave: false,
    saveUninitialized: false
}))

app.listen(port, function() {   // listen(서버띄울 포트번호, 띄운 후 실행할 코드)
    console.log('listening on http://localhost:3000/');
});

// 로그인 상태인지 확인하는 함수
function checkLoggedIn(req, res, next) {
    if (!req.session.userId) {
        res.redirect('/');
    }
    else {
        next(); // 로그인상태일 때는 원래 요청대로 흘러가도록
    }
}

// 초기화면 - 로그인
app.get('/', function(req, res) { 
    res.sendFile(__dirname + '/public/login.html');
});

app.post('/api/login', function(req, res) {
    const { userId, password } = req.body;
    const sql = 'SELECT * from users WHERE userId = ?';
    pool.query(sql, [userId], (err, rows) => {

        if (err) {
            console.error('DB에러:', err);
            return res.status(500).json({message: 'DB'});
        }
        if (rows.length == 0) {
            return res.status(401).json({message: '존재하지 않는 아이디입니다.'});
        }

        const hashedPW = rows[0].password;
        bcrypt.compare(password, hashedPW, (err, same) => { 
            console.log(same) ;

            if (same) {
                req.session.userId = userId;
                console.log(req.session);
                res.status(200).json({message: '로그인 성공'});
            }
            else {
                res.status(401).json({message: '아이디 또는 비밀번호가 일치하지 않습니다.'});
            }
        });
    })
})

app.get('/api/user-info', (req, res) => {
    if(req.session.userId) {
        res.status(200).json({
            isLoggedIn: true,
            userId: req.session.userId
        });
    }
    else {
        res.status(401).json({
            isLoggedIn: false,
            message: '비로그인 상태입니다.'
        });
    }
})

app.post('/api/logout', function(req, res) {
    req.session.destroy(function(err) {
        if (err) {
            console.error('세션 파괴 에러:', err);
            return res.status(500).json({message: '로그아웃 실패'});
        }
        res.status(200).json({ message: '로그아웃 성공' });
    })
})

// 회원가입
app.get('/join', function(req, res) {
    res.sendFile(__dirname + '/public/join.html');
})

app.post('/api/register', function(req, res) {
    const { userId, password, name} = req.body;

    bcrypt.hash(password, 10, (err, hashedPW) => { 
        if (err) {
            console.error('비밀번호 암호화 에러:', err);
            return res.status(500).json({message: '암호화 실패'});
        }

        const sql = 'INSERT INTO users (userId, password, name) VALUES (?, ?, ?)';
        pool.query(sql, [userId, hashedPW, name], (err, result) => {
            if (err) {
                console.error('DB 저장 에러:', err);
                return res.status(500).json({message: 'DB에러'});
            }
            res.status(200).json({message: '사용자 등록 완료'});
        })
    });        
})

// 회원가입 아이디 중복 확인
app.get('/api/join/:id', function(req, res) {
    const userId = req.params.id;

    const sql = 'SELECT userId FROM users WHERE userId = ?';
    pool.query(sql, [userId], (err, rows) => {
        if (err) {
            console.error('DB 에러:', err);
            return res.status(500).json({message: 'DB에러'});
        }
        const user = rows.length > 0;
        res.json({ exist: user}); // true, false
    })
})

// 게시물 리스트
app.get('/home', checkLoggedIn, function(req, res) { 
    res.sendFile(__dirname + '/public/boardList.html');
});

app.get('/api/list', function(req, res) {
    const sql = 'SELECT postId, users.userId, postedAt, title, content, name FROM posts JOIN users ON posts.userId = users.userId ORDER BY postId DESC;'
    pool.query(sql, (err, rows) => {
        if (err) {
            console.error('DB 에러:', err);
            return res.status(500).json({message: 'DB에러'});
        }
        res.json(rows);
    })
})

// 게시물 상세보기
app.get('/detail', checkLoggedIn, function(req, res) {
    res.sendFile(__dirname + '/public/boardDetail.html');
})

app.get('/api/detail/:id', function(req, res) {
    const postId = req.params.id;
    
    const sql = 'SELECT postId, users.userId, postedAt, title, content, name FROM posts JOIN users ON posts.userId = users.userId WHERE postId = ?;'
    pool.query(sql, [postId], (err, rows) => {
        if (err) {
            console.log('DB 에러 (게시물 상세 조회):', err);
            return res.status(500).json({message: 'DB에러'});
        }
        if (rows.length == 0) {
            return res.status(404).json({message: '게시물을 찾을 수 없습니다.'});
        }
        res.json(rows[0]);
    })
})

// 게시물 등록
app.get('/form', checkLoggedIn, function(req, res) {
    res.sendFile(__dirname + '/public/boardForm.html');
})

app.post('/api/new', function(req, res) {
    const { title, content } = req.body;
    const userId = req.session.userId;
    content.replace(/\n/g, "<br>");

    const sql = 'INSERT INTO posts (userId, title, content) VALUES (?, ?, ?)';
    pool.query(sql, [userId, title, content], (err, result) => {
        if (err) {
            console.error('DB 저장 에러:', err);
            return res.status(500).json({message: 'DB에러'});
        }
        res.status(200).json({message: '게시물 등록 완료'});
    })
})

// 사용자 이름 조회
app.get('/api/name/:id', function(req, res) {
    const userId = req.session.userId;
    const sql = 'SELECT userId, name FROM users WHERE userId = ?;'
    pool.query(sql, [userId], (err, rows) => {
        if (err) {
            console.error('DB 에러:', err);
            return res.status(500).json({message: 'DB에러'});
        }
        res.json(rows);
    })
})

// 게시물 수정
app.get('/update', checkLoggedIn, function(req, res) {
    res.sendFile(__dirname + '/public/boardUpdate.html');
})

app.patch('/api/update/:id', function(req, res) {
    const { title, content, postId } = req.body;

    const sql = 'UPDATE posts SET title = ?, content = ? WHERE postId = ?';
    pool.query(sql, [title, content, postId], (err, result) => {
        if (err) {
            console.error('DB 저장 에러:', err);
            return res.status(500).json({message: 'DB에러'});
        }
        res.status(200).json({message: '게시물 수정 완료'});
    })
})

// 게시물 삭제
app.delete('/api/delete/:id', function(req, res) {
    const postId = req.params.id;

    const sql = 'DELETE FROM posts WHERE postId = ?';
    pool.query(sql, [postId], (err, result) => {
        if (err) {
            console.error('DB 삭제 에러:', err);
            return res.status(500).json({message: 'DB에러'});
        }
         
    })
})

// 댓글 등록
app.post('/api/newcomment', function(req, res) {
    const { content, postId } = req.body;
    const userId = req.session.userId;

    const sql = 'INSERT INTO comments (userId, content, postId) VALUES (?, ?, ?)';
    pool.query(sql, [userId, content, postId], (err, result) => {
        if (err) {
            console.error('DB 저장 에러:', err);
            return res.status(500).json({message: 'DB에러'});
        }
        res.status(200).json({message: '댓글 등록 완료'});
    })
})

app.get('/api/commentlist/:id', function(req, res) {
    const postId = req.params.id;

    const sql = 'SELECT commentId, users.userId, content, createdAt, name FROM comments JOIN users ON comments.userId = users.userId WHERE postId = ? ORDER BY commentId DESC;'
    pool.query(sql, [postId], (err, rows) => {
        if (err) {
            console.error('DB 에러:', err);
            return res.status(500).json({message: 'DB에러'});
        }
        res.json(rows);
    })
})

// 댓글 삭제
app.delete('/api/commentdelete/:id', function(req, res) {
    const commentId = req.params.id;

    const sql = 'DELETE FROM comments WHERE commentId = ?';
    pool.query(sql, [commentId], (err, result) => {
        if (err) {
            console.error('DB 삭제 에러:', err);
            return res.status(500).json({message: 'DB에러'});
        }
        res.status(200).json({message: '댓글 삭제 완료'});

    })
})

// 좋아요 등록
app.post('/api/like', function(req, res) {
    const { postId } = req.body;
    const userId = req.session.userId;
    console.log(userId);
    const sql = 'INSERT INTO likes (postId, userId) VALUES (?, ?)';
    pool.query(sql, [postId, userId], (err, result) => {
        if (err) {
            console.error('DB 저장 에러:', err);
            return res.status(500).json({message: 'DB에러'});
        }
        res.status(200).json({message: '좋아요 등록 완료'});
    })
})

app.get('/api/like/:id', function(req, res) {
    const postId = req.params.id;
    const userId = req.session.userId;

    const sql = 'SELECT * FROM likes WHERE postId = ? AND userId = ?';
    pool.query(sql, [postId, userId], (err, rows) => {
        if (err) {
            console.error('DB 에러:', err);
            return res.status(500).json({message: 'DB에러'});
        }
        const like = rows.length > 0;
        res.json(like); // true, false
    })
})

// 좋아요 삭제
app.delete('/api/likedelete/:id', function(req, res) {
    const postId = req.params.id;
    const userId = req.session.userId;

    const sql = 'DELETE FROM likes WHERE postId = ? AND userId = ?';
    pool.query(sql, [postId, userId], (err, result) => {
        if (err) {
            console.error('DB 삭제 에러:', err);
            return res.status(500).json({message: 'DB에러'});
        }
        res.status(200).json({message: '좋아요 삭제 완료'});

    })
})

// 좋아요 수
app.get('/api/countlike/:id', function(req, res) {
    const postId = req.params.id;

    const sql = 'SELECT COUNT(*) as count FROM likes WHERE postId = ?';
    pool.query(sql, [postId], (err, rows) => {
        if (err) {
            console.error('DB 에러:', err);
            return res.status(500).json({message: 'DB에러'});
        }
        // console.log(postId, '의 좋아요 수', Number(rows[0].count));
        res.json({ count:  Number(rows[0].count) });
    })
})

// 댓글 수
app.get('/api/countcomment/:id', function(req, res) {
    const postId = req.params.id;

    const sql = 'SELECT COUNT(*) as count FROM comments WHERE postId = ?;';
    pool.query(sql, [postId], (err, rows) => {
        if (err) {
            console.error('DB 에러:', err);
            return res.status(500).json({message: 'DB에러'});
        }
        res.json({ count:  Number(rows[0].count) });
    })
})
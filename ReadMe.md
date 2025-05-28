## 초기 설정
1. 패키지 설치
    ```
    npm install
    ```

2. 데이터베이스 생성
    ```
    mysql -u root -p
    CREATE DATABASE postboard; 
    USE postboard; 
    exit;
    ```
3. 테이블 생성
    ```
    mysql -u root -p postBoard < dump.sql
    ```
## 실행
```
node server.js
```

## 입력값 제한
- 아이디: 5 ~ 20자 (영문/숫자만 가능)
- 비밀번호: 5 ~ 20자 (영문/숫자만 가능)
- 이름: 1 ~ 15자
- 제목: 1 ~ 50자
- 내용: 1 ~ 2000자
- 댓글: 1 ~ 400자
# 커밋 수행

변경된 파일들을 분석하고 적절한 커밋 메시지를 작성하여 커밋합니다.

## 수행 단계

1. `git status`로 변경된 파일 확인
2. `git diff`로 변경 내용 분석
3. 변경 사항을 분석하여 커밋 메시지 작성:
   - 커밋 타입: feat, fix, docs, style, refactor, test, chore 중 선택
   - 커밋 메시지는 한국어로 작성
   - 제목은 50자 이내로 간결하게
   - 필요시 본문에 상세 설명 추가
4. 모든 변경 파일을 스테이징 (`git add .`)
5. 커밋 수행 (Co-Authored-By 포함)
6. 커밋 결과 확인

## 커밋 메시지 형식

```
<type>: <subject>

<body (선택)>

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>
```

## 커밋 타입

- `feat`: 새로운 기능 추가
- `fix`: 버그 수정
- `docs`: 문서 수정
- `style`: 코드 포맷팅, 세미콜론 누락 등 (기능 변경 없음)
- `refactor`: 코드 리팩토링
- `test`: 테스트 추가/수정
- `chore`: 빌드, 패키지 매니저 설정 등

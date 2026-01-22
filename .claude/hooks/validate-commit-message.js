#!/usr/bin/env node
/**
 * Claude Code Hook: 커밋 메시지 검증
 * Conventional Commits 형식을 준수하는지 검증합니다.
 * 한국어 커밋 메시지도 허용합니다.
 */

// stdin에서 hook 데이터 읽기
let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
  input += chunk;
});

process.stdin.on('end', () => {
  try {
    const hookData = JSON.parse(input);
    const toolInput = hookData.tool_input || {};
    const command = toolInput.command || '';

    // git commit 명령어인지 확인
    if (!command.includes('git commit')) {
      process.exit(0);
    }

    // 커밋 메시지 추출
    let commitMessage = '';

    // HEREDOC 형식 (<<'EOF' 또는 <<EOF)
    const heredocMatch = command.match(/<<['"]?EOF['"]?\n([\s\S]*?)\nEOF/i);
    if (heredocMatch) {
      commitMessage = heredocMatch[1].trim();
    }
    // -m "메시지" 형식
    else {
      const messageMatch = command.match(/git\s+commit\s+.*-m\s+["']([^"']+)["']/);
      if (messageMatch) {
        commitMessage = messageMatch[1].trim();
      }
    }

    // 커밋 메시지가 없으면 통과 (대화형 커밋일 수 있음)
    if (!commitMessage) {
      process.exit(0);
    }

    // 첫 줄만 검사 (본문은 자유롭게 작성 가능)
    const firstLine = commitMessage.split('\n')[0].trim();

    // Conventional Commits 허용 타입
    const validTypes = [
      'feat',     // 새로운 기능
      'fix',      // 버그 수정
      'docs',     // 문서 변경
      'style',    // 코드 스타일 변경 (포맷팅 등)
      'refactor', // 리팩토링
      'perf',     // 성능 개선
      'test',     // 테스트 추가/수정
      'build',    // 빌드 시스템 변경
      'ci',       // CI 설정 변경
      'chore',    // 기타 변경
      'revert',   // 커밋 되돌리기
    ];

    // Conventional Commits 패턴
    // type(scope)?: description
    // type: description
    const conventionalPattern = new RegExp(
      `^(${validTypes.join('|')})(\\([a-zA-Z0-9가-힣_-]+\\))?(!)?:\\s*.+$`,
      'i'
    );

    // 검증
    if (!conventionalPattern.test(firstLine)) {
      console.error(`📝 커밋 메시지 형식 오류`);
      console.error(`   현재 메시지: "${firstLine}"`);
      console.error('');
      console.error('   올바른 형식: <type>: <description>');
      console.error('   또는: <type>(<scope>): <description>');
      console.error('');
      console.error('   허용되는 타입:');
      console.error('   - feat: 새로운 기능');
      console.error('   - fix: 버그 수정');
      console.error('   - docs: 문서 변경');
      console.error('   - style: 코드 스타일 변경');
      console.error('   - refactor: 리팩토링');
      console.error('   - perf: 성능 개선');
      console.error('   - test: 테스트 추가/수정');
      console.error('   - build: 빌드 시스템 변경');
      console.error('   - ci: CI 설정 변경');
      console.error('   - chore: 기타 변경');
      console.error('   - revert: 커밋 되돌리기');
      console.error('');
      console.error('   예시:');
      console.error('   - feat: 로그인 기능 추가');
      console.error('   - fix(auth): 토큰 만료 버그 수정');
      console.error('   - docs: README 업데이트');
      process.exit(2);
    }

    // 통과
    process.exit(0);

  } catch (error) {
    console.error(`Hook 오류: ${error.message}`);
    process.exit(0);
  }
});

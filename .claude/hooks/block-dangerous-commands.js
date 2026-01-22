#!/usr/bin/env node
/**
 * Claude Code Hook: 위험한 Bash 명령어 차단
 * 시스템에 치명적인 손상을 줄 수 있는 명령어를 사전에 차단합니다.
 */

const fs = require('fs');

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

    // 위험한 명령어 패턴 정의
    const dangerousPatterns = [
      // 전체 시스템 삭제
      { pattern: /rm\s+(-[a-z]*)?-rf\s+\/(?!\w)/i, message: '루트 디렉토리 삭제 시도 차단' },
      { pattern: /rm\s+(-[a-z]*)?-rf\s+~(?![a-zA-Z])/i, message: '홈 디렉토리 삭제 시도 차단' },
      { pattern: /rm\s+(-[a-z]*)?-rf\s+\*(?!\w)/i, message: '와일드카드 삭제 시도 차단' },
      { pattern: /rm\s+(-[a-z]*)?-rf\s+\.\s*$/i, message: '현재 디렉토리 삭제 시도 차단' },

      // 디스크 포맷/파괴
      { pattern: /mkfs\./i, message: '파일시스템 포맷 시도 차단' },
      { pattern: /dd\s+if=.*of=\/dev\//i, message: '디스크 직접 쓰기 시도 차단' },
      { pattern: />\s*\/dev\/sd[a-z]/i, message: '디스크 직접 쓰기 시도 차단' },
      { pattern: />\s*\/dev\/nvme/i, message: 'NVMe 디스크 직접 쓰기 시도 차단' },

      // Fork bomb
      { pattern: /:\(\)\s*\{\s*:\s*\|\s*:\s*&\s*\}\s*;?\s*:/i, message: 'Fork bomb 시도 차단' },
      { pattern: /\.\(\)\s*\{\s*\.\s*\|\s*\.\s*&\s*\}\s*;?\s*\./i, message: 'Fork bomb 시도 차단' },

      // 위험한 권한 변경
      { pattern: /chmod\s+(-[a-z]*\s+)?777\s+\/(?!\w)/i, message: '루트 권한 변경 시도 차단' },
      { pattern: /chmod\s+(-[a-z]*)?-R\s+777\s+\//i, message: '재귀적 권한 변경 시도 차단' },
      { pattern: /chown\s+(-[a-z]*)?-R\s+.*\s+\/(?!\w)/i, message: '루트 소유권 변경 시도 차단' },

      // 시스템 설정 파괴
      { pattern: />\s*\/etc\//i, message: '시스템 설정 파일 덮어쓰기 시도 차단' },
      { pattern: /rm\s+(-[a-z]*\s+)?\/etc\//i, message: '시스템 설정 파일 삭제 시도 차단' },

      // 부팅 관련
      { pattern: /rm\s+(-[a-z]*\s+)?\/boot\//i, message: '부트 파일 삭제 시도 차단' },
      { pattern: />\s*\/boot\//i, message: '부트 파일 덮어쓰기 시도 차단' },
    ];

    // 명령어 검사
    for (const { pattern, message } of dangerousPatterns) {
      if (pattern.test(command)) {
        // 차단: 종료 코드 2, stderr로 메시지 출력
        console.error(`🚫 위험한 명령어 차단: ${message}`);
        console.error(`   명령어: ${command.substring(0, 100)}${command.length > 100 ? '...' : ''}`);
        process.exit(2);
      }
    }

    // 통과: 종료 코드 0
    process.exit(0);

  } catch (error) {
    // JSON 파싱 실패 시에도 통과 (안전하게 처리)
    console.error(`Hook 오류: ${error.message}`);
    process.exit(0);
  }
});

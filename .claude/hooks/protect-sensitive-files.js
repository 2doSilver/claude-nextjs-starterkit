#!/usr/bin/env node
/**
 * Claude Code Hook: 민감한 파일 보호
 * 환경 변수, 인증 정보, 비밀 키 등 민감한 파일에 대한 접근을 차단합니다.
 */

const path = require('path');

// stdin에서 hook 데이터 읽기
let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
  input += chunk;
});

process.stdin.on('end', () => {
  try {
    const hookData = JSON.parse(input);
    const toolName = hookData.tool_name || '';
    const toolInput = hookData.tool_input || {};

    // 파일 경로 추출 (도구에 따라 다른 파라미터 사용)
    let filePath = '';
    if (toolInput.file_path) {
      filePath = toolInput.file_path;
    } else if (toolInput.path) {
      filePath = toolInput.path;
    } else if (toolInput.command) {
      // Bash 명령어에서 파일 경로 추출 시도
      filePath = toolInput.command;
    }

    // 파일명 추출
    const fileName = path.basename(filePath);
    const normalizedPath = filePath.replace(/\\/g, '/').toLowerCase();

    // 보호할 파일 패턴 정의
    const sensitivePatterns = [
      // 환경 변수 파일
      { pattern: /^\.env$/i, message: '환경 변수 파일 (.env)' },
      { pattern: /^\.env\..+$/i, message: '환경 변수 파일 (.env.*)' },
      { pattern: /\.env\.local$/i, message: '로컬 환경 변수 파일' },
      { pattern: /\.env\.production$/i, message: '프로덕션 환경 변수 파일' },
      { pattern: /\.env\.development$/i, message: '개발 환경 변수 파일' },

      // 인증/비밀 키 파일
      { pattern: /^credentials\.json$/i, message: '인증 정보 파일 (credentials.json)' },
      { pattern: /^secrets?\..+$/i, message: '비밀 정보 파일 (secrets.*)' },
      { pattern: /\.pem$/i, message: 'PEM 인증서/키 파일' },
      { pattern: /\.key$/i, message: '비밀 키 파일' },
      { pattern: /\.p12$/i, message: 'PKCS#12 인증서 파일' },
      { pattern: /\.pfx$/i, message: 'PFX 인증서 파일' },
      { pattern: /^id_rsa$/i, message: 'SSH 비밀 키' },
      { pattern: /^id_ed25519$/i, message: 'SSH 비밀 키' },
      { pattern: /^id_ecdsa$/i, message: 'SSH 비밀 키' },

      // API 키 파일
      { pattern: /^api[_-]?keys?\.json$/i, message: 'API 키 파일' },
      { pattern: /^\.api[_-]?key$/i, message: 'API 키 파일' },

      // 데이터베이스 설정
      { pattern: /^database\.yml$/i, message: '데이터베이스 설정 파일' },
      { pattern: /^\.pgpass$/i, message: 'PostgreSQL 비밀번호 파일' },
      { pattern: /^\.my\.cnf$/i, message: 'MySQL 설정 파일' },

      // 클라우드 인증
      { pattern: /^\.aws\/credentials$/i, message: 'AWS 인증 정보' },
      { pattern: /^\.gcloud\/.+\.json$/i, message: 'GCP 인증 정보' },
      { pattern: /^\.azure\/.+$/i, message: 'Azure 인증 정보' },

      // Claude Code 설정 보호
      { pattern: /settings\.local\.json$/i, message: 'Claude Code 로컬 설정 (hooks 보호)' },
    ];

    // 경로 패턴 검사
    const pathPatterns = [
      { pattern: /\/\.aws\/credentials/i, message: 'AWS 인증 정보' },
      { pattern: /\/\.ssh\/id_/i, message: 'SSH 키' },
      { pattern: /\/\.gnupg\//i, message: 'GPG 키' },
    ];

    // 파일명 패턴 검사
    for (const { pattern, message } of sensitivePatterns) {
      if (pattern.test(fileName)) {
        console.error(`🔒 민감한 파일 보호: ${message}`);
        console.error(`   파일: ${fileName}`);
        console.error(`   이 파일은 보안상 이유로 접근이 제한됩니다.`);
        process.exit(2);
      }
    }

    // 경로 패턴 검사
    for (const { pattern, message } of pathPatterns) {
      if (pattern.test(normalizedPath)) {
        console.error(`🔒 민감한 경로 보호: ${message}`);
        console.error(`   경로: ${filePath}`);
        console.error(`   이 경로는 보안상 이유로 접근이 제한됩니다.`);
        process.exit(2);
      }
    }

    // 통과
    process.exit(0);

  } catch (error) {
    console.error(`Hook 오류: ${error.message}`);
    process.exit(0);
  }
});
